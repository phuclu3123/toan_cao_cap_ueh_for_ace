import crypto from 'node:crypto';
import mongoose from 'mongoose';
import { ClassroomAssessment, ClassroomAttempt, ClassroomAudit } from '../persistence/Classroom.js';
import { classAccess, recordAudit } from './classrooms.js';
import { fail, identity, emailOf, validateAssessment, sanitizeAnswers, scoreMultipleChoice, studentQuestions, validateGrading, gradingSummary, text, assessmentAdmission, multipleChoiceReview, rubricFor } from './policy.js';
import { classroomAiReadiness, buildGradingContext } from '../ai/gradingContext.js';
import { buildAiGradingRequest } from '../ai/contracts.js';
import { prepareNotificationStore, recordClassroomNotification } from '../../notifications/index.js';

export async function assessmentAccess(assessmentId, user, teacherOnly = false) {
  const assessment = await ClassroomAssessment.findOne({ id: assessmentId }).lean();
  if (!assessment) throw fail(404, 'ASSESSMENT_NOT_FOUND', 'Không tìm thấy đề thi.');
  const access = await classAccess(assessment.classroomId, user, teacherOnly);
  if (!access.teacher && (assessment.status === 'DRAFT' || assessment.deletedAt)) throw fail(404, 'ASSESSMENT_NOT_FOUND', 'Đề thi chưa được phát hành hoặc đã được chuyển vào mục đã xóa.');
  return { ...access, assessment };
}

export async function getAssessment(assessmentId, user) {
  const { assessment, classroom, teacher } = await assessmentAccess(assessmentId, user);
  const attempt = await ClassroomAttempt.findOne({ assessmentId, userId: identity(user) }).select('id status deadlineAt gradeState').lean();
  if (teacher) return { assessment, classroom, teacher, attempt, admission: assessmentAdmission(assessment), attemptCount: await ClassroomAttempt.countDocuments({ assessmentId }), serverNow: new Date() };
  const { questions, ...metadata } = assessment;
  return { assessment: { ...metadata, outline: questions.map(({ id, type, points }, index) => ({ id, type, points, number: index + 1 })) }, classroom, teacher, attempt, admission: assessmentAdmission(assessment), serverNow: new Date() };
}

export async function saveAssessment(assessmentId, user, input) {
  const { assessment } = await assessmentAccess(assessmentId, user, true);
  if (assessment.deletedAt) throw fail(409, 'ASSESSMENT_DELETED', 'Khôi phục đề từ mục đã xóa trước khi sửa.');
  if (assessment.status === 'OPEN') throw fail(409, 'ASSESSMENT_LOCKED', 'Tạm đóng lượt mới trước khi sửa đề. Các lượt đã bắt đầu giữ nguyên đề và thời hạn cũ.');
  if (assessment.solutionsReleased) throw fail(409, 'SOLUTIONS_ALREADY_RELEASED', 'Đáp án đã được công bố. Nhân bản thành đề mới để chỉnh sửa và tổ chức lượt thi khác.');
  if (!Number.isInteger(input.version) || input.version !== assessment.version) throw fail(409, 'ASSESSMENT_CHANGED', 'Bản nháp đã thay đổi ở nơi khác. Tải lại trước khi lưu.');
  const values = validateAssessment(input, assessment.status !== 'DRAFT');
  const row = await ClassroomAssessment.findOneAndUpdate({ id: assessmentId, version: input.version, status: assessment.status, deletedAt: null, solutionsReleased: false }, { $set: values, $inc: { version: 1 } }, { returnDocument: 'after', runValidators: true }).lean();
  if (!row) throw fail(409, 'ASSESSMENT_CHANGED', 'Bản nháp vừa thay đổi. Vui lòng tải lại.');
  await recordAudit(user, 'SAVE_ASSESSMENT', { classroomId: assessment.classroomId, assessmentId, details: { previousVersion: assessment.version, version: row.version, appliesToNewAttemptsOnly: assessment.status !== 'DRAFT' } });
  return row;
}

export async function publishAssessment(assessmentId, user, input) {
  const { assessment } = await assessmentAccess(assessmentId, user, true);
  if (assessment.deletedAt || assessment.status !== 'DRAFT' || input.version !== assessment.version) throw fail(409, 'ASSESSMENT_CHANGED', 'Tải lại bản nháp mới nhất trước khi phát hành.');
  validateAssessment(assessment, true);
  if (assessment.closesAt && new Date(assessment.closesAt) <= new Date()) throw fail(422, 'INVALID_SCHEDULE', 'Hạn nộp đã qua. Chọn thời gian mới trước khi phát hành.');
  const row = await ClassroomAssessment.findOneAndUpdate({ id: assessmentId, version: input.version, status: 'DRAFT', deletedAt: null }, { $set: { status: 'OPEN', publishedAt: new Date() }, $inc: { version: 1 } }, { returnDocument: 'after' }).lean();
  if (!row) throw fail(409, 'ASSESSMENT_CHANGED', 'Đề vừa thay đổi. Vui lòng tải lại.');
  await recordAudit(user, 'PUBLISH_ASSESSMENT', { classroomId: assessment.classroomId, assessmentId });
  return row;
}

export async function startAttempt(assessmentId, user) {
  const { teacher } = await assessmentAccess(assessmentId, user);
  if (teacher) throw fail(403, 'STUDENT_ATTEMPT_REQUIRED', 'Giáo viên dùng trình soạn đề và bàn chấm; lượt làm dành cho học viên.');
  const existing = await ClassroomAttempt.findOne({ assessmentId, userId: identity(user) }).lean();
  if (existing) return { attemptId: existing.id };
  try {
    // Serialize admission with closing/releasing this same assessment. A request
    // that began before closure cannot create a late attempt after keys release.
    return await mongoose.connection.transaction(async session => {
      const retry = await ClassroomAttempt.findOne({ assessmentId, userId: identity(user) }).session(session).lean();
      if (retry) return { attemptId: retry.id };
      const now = new Date();
      const current = await ClassroomAssessment.findOneAndUpdate({ id: assessmentId, status: 'OPEN', deletedAt: null, solutionsReleased: false, $and: [{ $or: [{ opensAt: null }, { opensAt: { $lte: now } }] }, { $or: [{ closesAt: null }, { closesAt: { $gt: now } }] }] }, { $inc: { admissionVersion: 1 } }, { session, returnDocument: 'after' }).lean();
      if (!current) {
        const latest = await ClassroomAssessment.findOne({ id: assessmentId }).session(session).lean();
        const admission = assessmentAdmission(latest || { status: 'CLOSED' });
        throw fail(403, `ASSESSMENT_${admission.code}`, `${admission.title}. ${admission.message}`);
      }
      const deadlineAt = new Date(Math.min(now.getTime() + current.durationMinutes * 60000, current.closesAt ? new Date(current.closesAt).getTime() : Infinity));
      const [row] = await ClassroomAttempt.create([{ id: crypto.randomUUID(), classroomId: current.classroomId, assessmentId, userId: identity(user), studentName: user.name || emailOf(user), email: emailOf(user), startedAt: now, deadlineAt, snapshot: { title: current.title, instructions: current.instructions, durationMinutes: current.durationMinutes, version: current.version, questions: current.questions } }], { session });
      return { attemptId: row.id };
    }, { readPreference: 'primary', readConcern: { level: 'snapshot' }, writeConcern: { w: 'majority' } });
  } catch (error) {
    if (error.code !== 11000) throw error;
    const row = await ClassroomAttempt.findOne({ assessmentId, userId: identity(user) }).lean();
    if (!row) throw error;
    return { attemptId: row.id };
  }
}

export async function finalizeExpired(attempt) {
  if (attempt.status !== 'IN_PROGRESS' || new Date(attempt.deadlineAt).getTime() > Date.now()) return attempt;
  const row = await ClassroomAttempt.findOneAndUpdate({ id: attempt.id, status: 'IN_PROGRESS', answerVersion: attempt.answerVersion, deadlineAt: { $lte: new Date() } }, { $set: { status: 'SUBMITTED', submittedAt: attempt.deadlineAt, submissionReason: 'TIME', mcScore: scoreMultipleChoice(attempt.snapshot.questions, attempt.answers) } }, { returnDocument: 'after' }).lean();
  return row || await ClassroomAttempt.findOne({ id: attempt.id }).lean();
}

export async function attemptAccess(attemptId, user, teacherOnly = false) {
  let attempt = await ClassroomAttempt.findOne({ id: attemptId }).lean();
  if (!attempt) throw fail(404, 'ATTEMPT_NOT_FOUND', 'Không tìm thấy bài nộp.');
  const access = await classAccess(attempt.classroomId, user, teacherOnly);
  if (!access.teacher && attempt.userId !== identity(user)) throw fail(403, 'ATTEMPT_FORBIDDEN', 'Bạn không có quyền mở bài nộp này.');
  attempt = await finalizeExpired(attempt);
  return { ...access, attempt };
}

export async function getAttempt(attemptId, user) {
  const { attempt, classroom, teacher } = await attemptAccess(attemptId, user);
  const assessment = await ClassroomAssessment.findOne({ id: attempt.assessmentId }).select('id solutionsReleased mcReviewMode').lean();
  const reveal = Boolean(teacher || (assessment?.solutionsReleased && attempt.status === 'SUBMITTED'));
  const gradingVisible = teacher || Boolean(attempt.publishedGrading) || attempt.gradeState === 'PUBLISHED';
  const { snapshot, files, grading, publishedGrading, publishedGradeVersion, ...metadata } = attempt;
  metadata.answers ||= {}; // MongoDB may omit an empty Mixed object on insert.
  const visibleGrading = teacher ? grading : publishedGrading || (attempt.gradeState === 'PUBLISHED' ? grading : null);
  const reviewQuestions = snapshot.questions.map(question => question.type === 'ESSAY' && !teacher && visibleGrading ? { ...question, rubric: rubricFor(question, visibleGrading) } : question);
  const mcReview = attempt.status === 'SUBMITTED' ? multipleChoiceReview(snapshot.questions, attempt.answers) : null;
  const mcMode = assessment?.mcReviewMode || 'AFTER_SUBMIT';
  const mcAnswersVisible = teacher || attempt.status === 'SUBMITTED' && (mcMode === 'AFTER_SUBMIT' || mcMode === 'ON_RELEASE' && assessment?.solutionsReleased);
  const visibleQuestions = reviewQuestions.map(question => question.type === 'MC' ? mcAnswersVisible ? question : studentQuestions([question])[0] : reveal ? question : studentQuestions([question], gradingVisible)[0]);
  // The answer key, teacher reference and unannounced marks stay on the server.
  return { attempt: { ...metadata, mcReview, gradeState: !teacher && gradingVisible ? 'PUBLISHED' : metadata.gradeState, gradeVersion: !teacher && gradingVisible ? publishedGradeVersion ?? metadata.gradeVersion : metadata.gradeVersion, snapshot: { ...snapshot, questions: visibleQuestions }, files: files.map(({ storageId, ...file }) => file), grading: visibleGrading, summary: gradingVisible ? gradingSummary({ ...attempt, grading: visibleGrading }) : null }, classroom, teacher, solutionsReleased: reveal, mcAnswersVisible: Boolean(mcAnswersVisible), serverNow: new Date(), ai: teacher ? classroomAiReadiness() : undefined };
}

export async function saveAnswers(attemptId, user, input) {
  const { attempt, teacher } = await attemptAccess(attemptId, user);
  if (teacher || attempt.userId !== identity(user)) throw fail(403, 'STUDENT_ATTEMPT_REQUIRED', 'Chỉ học viên sở hữu lượt làm được lưu câu trả lời.');
  if (attempt.status !== 'IN_PROGRESS') throw fail(409, 'ATTEMPT_LOCKED', 'Bài đã nộp hoặc đã hết giờ.');
  if (!Number.isInteger(input.version) || input.version !== attempt.answerVersion) throw fail(409, 'ANSWERS_CHANGED', 'Câu trả lời đã thay đổi ở tab khác. Tải lại bản lưu mới nhất.');
  const answers = sanitizeAnswers(input.answers, attempt.snapshot.questions);
  const row = await ClassroomAttempt.findOneAndUpdate({ id: attemptId, userId: identity(user), status: 'IN_PROGRESS', answerVersion: input.version, deadlineAt: { $gt: new Date() } }, { $set: { answers }, $inc: { answerVersion: 1 } }, { returnDocument: 'after' }).select('answerVersion answers updatedAt').lean();
  if (!row) throw fail(409, 'ANSWERS_CHANGED', 'Bài đã hết giờ hoặc được lưu ở nơi khác. Tải lại để kiểm tra.');
  return { ...row, serverNow: new Date() };
}

export async function submitAttempt(attemptId, user, input) {
  const { attempt, teacher } = await attemptAccess(attemptId, user);
  if (teacher) throw fail(403, 'STUDENT_ATTEMPT_REQUIRED', 'Lượt nộp bài dành cho học viên.');
  if (attempt.status === 'SUBMITTED') return { attemptId, status: 'SUBMITTED' };
  if (input.version !== attempt.answerVersion) throw fail(409, 'ANSWERS_CHANGED', 'Chờ lưu hết câu trả lời rồi nộp lại.');
  const row = await ClassroomAttempt.findOneAndUpdate({ id: attemptId, userId: identity(user), status: 'IN_PROGRESS', answerVersion: input.version, deadlineAt: { $gt: new Date() } }, { $set: { status: 'SUBMITTED', submittedAt: new Date(), submissionReason: 'MANUAL', mcScore: scoreMultipleChoice(attempt.snapshot.questions, attempt.answers) } }, { returnDocument: 'after' }).lean();
  if (!row) throw fail(409, 'ANSWERS_CHANGED', 'Trạng thái bài đã thay đổi. Tải lại để kiểm tra.');
  await recordAudit(user, 'SUBMIT_ATTEMPT', { classroomId: attempt.classroomId, assessmentId: attempt.assessmentId, attemptId });
  return { attemptId, status: row.status };
}

export async function listSubmissions(assessmentId, user) {
  const { classroom, assessment } = await assessmentAccess(assessmentId, user, true);
  const rows = await ClassroomAttempt.find({ assessmentId }).sort({ studentName: 1, createdAt: 1 }).lean();
  const attempts = await Promise.all(rows.map(async value => {
    const row = await finalizeExpired(value);
    return { id: row.id, studentName: row.studentName, email: row.email, status: row.status, startedAt: row.startedAt, deadlineAt: row.deadlineAt, submittedAt: row.submittedAt, mcScore: row.mcScore, gradeState: row.gradeState, gradeVersion: row.gradeVersion, regradeRequest: row.regradeRequest, summary: gradingSummary(row), filesCount: row.files.length };
  }));
  return { classroom, assessment, attempts, ai: classroomAiReadiness() };
}

export async function saveGrading(attemptId, user, input) {
  const { attempt } = await attemptAccess(attemptId, user, true);
  if (attempt.status !== 'SUBMITTED') throw fail(409, 'ATTEMPT_IN_PROGRESS', 'Chỉ chấm sau khi học viên nộp bài hoặc hết giờ.');
  if (!Number.isInteger(input.version) || input.version !== attempt.gradeVersion) throw fail(409, 'GRADING_CHANGED', 'Bản chấm đã thay đổi ở nơi khác. Tải lại trước khi lưu.');
  const grading = validateGrading(input.grading || {}, attempt);
  const row = await ClassroomAttempt.findOneAndUpdate({ id: attemptId, gradeVersion: input.version, status: 'SUBMITTED' }, { $set: { grading, gradeState: 'DRAFT', gradedBy: identity(user) }, $inc: { gradeVersion: 1 } }, { returnDocument: 'after' }).lean();
  if (!row) throw fail(409, 'GRADING_CHANGED', 'Bản chấm vừa thay đổi. Vui lòng tải lại.');
  await recordAudit(user, 'SAVE_GRADING', { classroomId: attempt.classroomId, assessmentId: attempt.assessmentId, attemptId, details: { version: row.gradeVersion, scores: grading.scores, rubrics: grading.rubrics, feedback: grading.feedback, note: grading.note, annotationCount: grading.annotations.length } });
  return { grading, gradeVersion: row.gradeVersion, gradeState: row.gradeState, summary: gradingSummary(row) };
}

export async function publishGrading(attemptId, user, input) {
  const { attempt } = await attemptAccess(attemptId, user, true);
  if (attempt.status !== 'SUBMITTED' || attempt.gradeVersion !== input.version) throw fail(409, 'GRADING_CHANGED', 'Lưu và tải đúng bản chấm mới nhất trước khi công bố.');
  const summary = gradingSummary(attempt);
  if (!summary.complete) throw fail(422, 'GRADING_INCOMPLETE', 'Chấm đủ các tiêu chí tự luận trước khi công bố. Điểm 0 cần được nhập rõ ràng.');
  const update = { gradeState: 'PUBLISHED', gradePublishedAt: new Date(), gradedBy: identity(user), publishedGrading: attempt.grading, publishedGradeVersion: attempt.gradeVersion };
  if (attempt.regradeRequest) update.regradeRequest = { ...attempt.regradeRequest, status: 'RESOLVED', resolvedAt: new Date() };
  await prepareNotificationStore();
  const row = await mongoose.connection.transaction(async session => {
    const published = await ClassroomAttempt.findOneAndUpdate({ id: attemptId, gradeVersion: input.version, status: 'SUBMITTED' }, { $set: update }, { returnDocument: 'after', session }).select('id gradeVersion gradeState gradePublishedAt').lean();
    if (!published) throw fail(409, 'GRADING_CHANGED', 'Bản chấm vừa thay đổi. Vui lòng tải lại.');
    await recordClassroomNotification({ kind: 'classroom_grade_published', eventKey: `${attemptId}:${attempt.gradeVersion}`, recipientId: attempt.userId, actor: { id: identity(user), name: user.displayName || user.name || 'Giảng viên', avatar: '' }, assessmentTitle: attempt.snapshot.title, attemptId }, session);
    return published;
  });
  await recordAudit(user, 'PUBLISH_GRADING', { classroomId: attempt.classroomId, assessmentId: attempt.assessmentId, attemptId, details: { version: attempt.gradeVersion, totalScore: summary.totalScore } });
  return { ...row, summary };
}

export async function requestRegrade(attemptId, user, input) {
  const { attempt, classroom, teacher } = await attemptAccess(attemptId, user);
  if (teacher || (!attempt.publishedGrading && attempt.gradeState !== 'PUBLISHED')) throw fail(409, 'GRADE_NOT_PUBLISHED', 'Chỉ gửi yêu cầu xem lại sau khi điểm được công bố.');
  if (attempt.regradeRequest?.status === 'OPEN') throw fail(409, 'REGRADE_ALREADY_REQUESTED', 'Giáo viên đang xem yêu cầu hiện tại của bạn.');
  const request = { message: text(input.message, 2000, true), status: 'OPEN', createdAt: new Date() };
  await prepareNotificationStore();
  await mongoose.connection.transaction(async session => {
    const saved = await ClassroomAttempt.updateOne({ id: attemptId, userId: identity(user), $or: [{ regradeRequest: null }, { 'regradeRequest.status': { $ne: 'OPEN' } }] }, { $set: { regradeRequest: request } }, { session });
    if (!saved.modifiedCount) throw fail(409, 'REGRADE_ALREADY_REQUESTED', 'Giáo viên đang xem yêu cầu hiện tại của bạn.');
    await recordClassroomNotification({ kind: 'classroom_regrade_requested', eventKey: `${attemptId}:${request.createdAt.toISOString()}`, recipientId: classroom.ownerId, actor: { id: identity(user), name: attempt.studentName || 'Học viên', avatar: '' }, assessmentTitle: attempt.snapshot.title, classroomId: classroom.id, assessmentId: attempt.assessmentId, attemptId }, session);
  });
  return request;
}

export async function releaseSolutions(assessmentId, user) {
  const { assessment } = await assessmentAccess(assessmentId, user, true);
  const expired = await ClassroomAttempt.find({ assessmentId, status: 'IN_PROGRESS', deadlineAt: { $lte: new Date() } }).lean();
  for (const attempt of expired) await finalizeExpired(attempt);
  if (assessment.status !== 'CLOSED' || await ClassroomAttempt.exists({ assessmentId, status: 'IN_PROGRESS' })) throw fail(409, 'ASSESSMENT_STILL_ACTIVE', 'Đóng nhận lượt làm và chờ các bài đang làm kết thúc trước khi công bố đáp án.');
  const released = await ClassroomAssessment.updateOne({ id: assessmentId, version: assessment.version, status: 'CLOSED', deletedAt: null }, { $set: { solutionsReleased: true }, $inc: { version: 1 } });
  if (!released.modifiedCount) throw fail(409, 'ASSESSMENT_CHANGED', 'Đề vừa thay đổi. Tải lại trước khi công bố đáp án.');
  await recordAudit(user, 'RELEASE_SOLUTIONS', { classroomId: assessment.classroomId, assessmentId });
  return { solutionsReleased: true };
}
export async function gradingHistory(attemptId, user) {
  const { attempt } = await attemptAccess(attemptId, user, true);
  return ClassroomAudit.find({ attemptId: attempt.id }).select('-__v').sort({ createdAt: -1 }).limit(50).lean();
}
export async function gradingContext(attemptId, questionId, user) {
  const { attempt } = await attemptAccess(attemptId, user, true);
  const context = buildGradingContext(attempt, questionId);
  if (!context) throw fail(404, 'ESSAY_NOT_FOUND', 'Không tìm thấy câu tự luận.');
  return { readiness: classroomAiReadiness(), context, request: buildAiGradingRequest(context) };
}
