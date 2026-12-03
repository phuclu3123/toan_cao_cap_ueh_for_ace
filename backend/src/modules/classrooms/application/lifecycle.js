import mongoose from 'mongoose';
import { ClassroomAssessment, ClassroomAttempt } from '../persistence/Classroom.js';
import { assessmentAccess } from './assessments.js';
import { recordAudit } from './classrooms.js';
import { fail, identity, validateAssessment, text } from './policy.js';

const changed = () => fail(409, 'ASSESSMENT_CHANGED', 'Đề vừa thay đổi ở nơi khác. Tải lại trước khi tiếp tục.');
async function current(id, user, input = {}, allowDeleted = false) {
  const { assessment } = await assessmentAccess(id, user, true);
  if (!Number.isInteger(input.version) || input.version !== assessment.version) throw changed();
  if (assessment.deletedAt && !allowDeleted) throw fail(409, 'ASSESSMENT_DELETED', 'Khôi phục đề từ mục đã xóa trước khi tiếp tục.');
  return assessment;
}
async function update(assessment, user, action, values) {
  const row = await ClassroomAssessment.findOneAndUpdate({ id: assessment.id, version: assessment.version, status: assessment.status, deletedAt: assessment.deletedAt || null }, { $set: values, $inc: { version: 1 } }, { returnDocument: 'after', runValidators: true }).lean();
  if (!row) throw changed();
  await recordAudit(user, action, { classroomId: row.classroomId, assessmentId: row.id, details: { previousStatus: assessment.status, status: row.status, version: row.version, opensAt: row.opensAt, closesAt: row.closesAt } });
  return row;
}

export async function closeAssessment(id, user, input) {
  const exam = await current(id, user, input);
  if (exam.status !== 'OPEN') throw fail(409, 'ASSESSMENT_NOT_OPEN', 'Chỉ tạm đóng đề đang mở.');
  return update(exam, user, 'CLOSE_ASSESSMENT', { status: 'CLOSED' });
}

export async function retractAssessment(id, user, input) {
  const exam = await current(id, user, input);
  if (exam.status === 'DRAFT') return exam;
  if (exam.solutionsReleased) throw fail(409, 'SOLUTIONS_ALREADY_RELEASED', 'Đáp án đã công bố. Hãy nhân bản đề để tạo một đợt thi mới.');
  // Write the same admission document before counting attempts. Concurrent
  // starts must either precede this transaction or retry against DRAFT.
  const row = await mongoose.connection.transaction(async session => {
    const draft = await ClassroomAssessment.findOneAndUpdate({ id, version: exam.version, status: exam.status, deletedAt: null, solutionsReleased: false }, { $set: { status: 'DRAFT', publishedAt: null }, $inc: { version: 1 } }, { session, returnDocument: 'after' }).lean();
    if (!draft) throw changed();
    if (await ClassroomAttempt.exists({ assessmentId: id }).session(session)) throw fail(409, 'ASSESSMENT_HAS_ATTEMPTS', 'Đã có học viên bắt đầu. Tạm đóng rồi sửa đề; các lượt cũ phải giữ nguyên để tiếp tục chấm.');
    return draft;
  });
  await recordAudit(user, 'RETRACT_ASSESSMENT', { classroomId: row.classroomId, assessmentId: id, details: { version: row.version } });
  return row;
}

export async function reopenAssessment(id, user, input) {
  const exam = await current(id, user, input);
  if (!['CLOSED','OPEN'].includes(exam.status)) throw fail(409, 'ASSESSMENT_NOT_CLOSED', 'Phát hành bản nháp trước khi chỉnh lịch nhận bài.');
  if (exam.solutionsReleased) throw fail(409, 'SOLUTIONS_ALREADY_RELEASED', 'Đáp án đã được học viên xem nên không thể mở lại cùng đề. Nhân bản thành đợt thi mới.');
  const schedule = validateAssessment({ ...exam, ...(Object.hasOwn(input, 'opensAt') ? { opensAt: input.opensAt } : {}), ...(Object.hasOwn(input, 'closesAt') ? { closesAt: input.closesAt } : {}) }, true);
  if (schedule.closesAt && new Date(schedule.closesAt) <= new Date()) throw fail(422, 'INVALID_SCHEDULE', 'Hạn nộp chung đã qua. Đổi hạn hoặc bỏ hạn trước khi mở lại.');
  return update(exam, user, 'REOPEN_ASSESSMENT', { status: 'OPEN', opensAt: schedule.opensAt, closesAt: schedule.closesAt });
}

export async function scheduleAssessment(id, user, input) {
  const exam = await current(id, user, input);
  if (exam.solutionsReleased) throw fail(409, 'SOLUTIONS_ALREADY_RELEASED', 'Đáp án đã công bố. Nhân bản thành đợt mới trước khi đặt lịch.');
  const schedule = validateAssessment({ ...exam, opensAt: input.opensAt ?? null, closesAt: input.closesAt ?? null }, exam.status !== 'DRAFT');
  if (schedule.closesAt && new Date(schedule.closesAt) <= new Date()) throw fail(422, 'INVALID_SCHEDULE', 'Hạn nhận bài đã qua. Chọn hạn trong tương lai hoặc bỏ hạn chung.');
  return update(exam, user, 'SCHEDULE_ASSESSMENT', { opensAt: schedule.opensAt, closesAt: schedule.closesAt, status: exam.status === 'CLOSED' && input.open === true ? 'OPEN' : exam.status });
}

export async function setReviewSettings(id, user, input) {
  const exam = await current(id, user, input);
  if (!['AFTER_SUBMIT','ON_RELEASE','HIDDEN'].includes(input.mcReviewMode)) throw fail(422, 'INVALID_REVIEW_MODE', 'Chọn chế độ hiện đáp án hợp lệ.');
  return update(exam, user, 'SET_REVIEW_SETTINGS', { mcReviewMode: input.mcReviewMode });
}

export async function setAssessmentDetails(id,user,input) {
  const exam=await current(id,user,input);
  return update(exam,user,'UPDATE_ASSESSMENT_DETAILS',{title:text(input.title,180,true)});
}

export async function duplicateAssessment(id, user, input) {
  const exam = await current(id, user, input);
  const values = validateAssessment(exam);
  const row = await ClassroomAssessment.create({ ...values, classroomId: exam.classroomId, title: `${exam.title.slice(0, 165)} · Bản sao`, opensAt: null, closesAt: null, status: 'DRAFT', mcReviewMode: exam.mcReviewMode || 'AFTER_SUBMIT' });
  await recordAudit(user, 'DUPLICATE_ASSESSMENT', { classroomId: row.classroomId, assessmentId: row.id, details: { sourceId: id } });
  return row.toObject();
}

export async function deleteAssessment(id, user, input) {
  const exam = await current(id, user, input);
  // Existing attempts remain accessible and keep their deadline; only new
  // admission and discovery are removed. No files, accounts or marks are erased.
  return update(exam, user, 'DELETE_ASSESSMENT', { deletedAt: new Date(), deletedBy: identity(user), status: exam.status === 'DRAFT' ? 'DRAFT' : 'CLOSED' });
}

export async function restoreAssessment(id, user, input) {
  const exam = await current(id, user, input, true);
  if (!exam.deletedAt) throw fail(409, 'ASSESSMENT_NOT_DELETED', 'Đề này không nằm trong mục đã xóa.');
  // Restoring does not silently start accepting attempts again.
  return update(exam, user, 'RESTORE_ASSESSMENT', { deletedAt: null, deletedBy: null });
}
