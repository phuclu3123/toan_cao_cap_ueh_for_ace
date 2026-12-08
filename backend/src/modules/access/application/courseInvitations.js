import crypto from 'node:crypto';
import Invitation from '../persistence/CourseInvitation.js';
import JoinRequest from '../persistence/CourseJoinRequest.js';
import Enrollment from '../persistence/Enrollment.js';
import Audit from '../persistence/CourseAccessAudit.js';
import { getCourseOffering } from '../../learning/index.js';
import { getCourseAccess, grantEnrollment } from './enrollmentService.js';
import { courseAccessTransaction as transaction, requireCourseAccessStore } from './courseAccessService.js';

const fail = (status, code, message) => Object.assign(new Error(message), { status, code });
const hash = token => crypto.createHash('sha256').update(token).digest('hex');
const objectId = id => {
  if (typeof id !== 'string' || !/^[a-f0-9]{24}$/i.test(id)) throw fail(422, 'INVALID_ID', 'Mã không hợp lệ.');
  return id;
};
function secretKey() {
  const secret = process.env.COURSE_INVITE_SECRET || process.env.OTP_SECRET || process.env.SESSION_SECRET || process.env.JWT_SECRET;
  if (!secret) throw fail(503, 'INVITE_SECRET_REQUIRED', 'Chưa cấu hình khóa bảo vệ link mời.');
  return crypto.createHash('sha256').update('m4a:course-invitation:v1:').update(secret).digest();
}
function seal(token) {
  const iv = crypto.randomBytes(12);
  const cipher = crypto.createCipheriv('aes-256-gcm', secretKey(), iv);
  const encrypted = Buffer.concat([cipher.update(token, 'utf8'), cipher.final()]);
  return [iv, cipher.getAuthTag(), encrypted].map(part => part.toString('base64url')).join('.');
}
function unseal(value) {
  try {
    const [iv, tag, encrypted] = value.split('.').map(part => Buffer.from(part, 'base64url'));
    const decipher = crypto.createDecipheriv('aes-256-gcm', secretKey(), iv);
    decipher.setAuthTag(tag);
    return Buffer.concat([decipher.update(encrypted), decipher.final()]).toString('utf8');
  } catch { return null; }
}
function requireCourse(courseId) {
  requireCourseAccessStore();
  const course = getCourseOffering(courseId);
  if (!course) throw fail(404, 'COURSE_NOT_FOUND', 'Khóa học không tồn tại.');
  return course;
}
const view = doc => ({ id: String(doc._id), courseId: doc.courseId, title: doc.title, accessDays: null,
  expiresAt: doc.expiresAt, createdAt: doc.createdAt,
  status: doc.status === 'DISABLED' ? 'DISABLED' : new Date(doc.expiresAt) <= new Date() ? 'EXPIRED' : 'ACTIVE' });
const pathFor = (courseId, token) => `/course/${encodeURIComponent(courseId)}/join/${token}`;
async function findInvitation(courseId, token, session = null) {
  requireCourse(courseId);
  if (typeof token !== 'string' || !/^[A-Za-z0-9_-]{43}$/.test(token)) throw fail(404, 'INVITATION_NOT_FOUND', 'Không tìm thấy link mời này.');
  const doc = await Invitation.findOne({ courseId, tokenHash: hash(token) }).session(session).lean();
  if (!doc) throw fail(404, 'INVITATION_NOT_FOUND', 'Không tìm thấy link mời này.');
  return doc;
}
export async function previewCourseInvitation(courseId, token) {
  const invitation = await findInvitation(courseId, token);
  return { invitation: { ...view(invitation), courseTitle: getCourseOffering(courseId).title } };
}
export async function courseInvitationState(courseId, token, user) {
  const invitation = await findInvitation(courseId, token);
  const [request, access] = await Promise.all([
    JoinRequest.findOne({ invitationId: invitation._id, courseId, userId: user.id }).select('status createdAt decidedAt').lean(),
    getCourseAccess(user, courseId)
  ]);
  return { invitation: { ...view(invitation), courseTitle: getCourseOffering(courseId).title }, request, access };
}
export async function createCourseInvitation(courseId, input, actor) {
  requireCourse(courseId);
  if (typeof input.title !== 'string' || !input.title.trim() || input.title.length > 100) throw fail(422, 'INVALID_TITLE', 'Nhập tên link mời, tối đa 100 ký tự.');
  if (input.expiresAt != null && input.expiresAt !== '' && (typeof input.expiresAt !== 'string' || input.expiresAt.length > 40)) throw fail(422, 'INVALID_EXPIRY', 'Hạn nhận yêu cầu không hợp lệ.');
  const expiresAt = input.expiresAt ? new Date(input.expiresAt) : new Date(Date.now() + 7 * 86400000);
  if (!Number.isFinite(+expiresAt) || +expiresAt <= Date.now()) throw fail(422, 'INVALID_EXPIRY', 'Hạn nhận yêu cầu phải ở tương lai.');
  const token = crypto.randomBytes(32).toString('base64url');
  const tokenCipher = seal(token);
  const doc = await transaction(async session => {
    const [created] = await Invitation.create([{ courseId, title: input.title.trim(), tokenHash: hash(token), tokenCipher, expiresAt, createdBy: actor.id }], { session });
    await Audit.create([{ courseId, action: 'CREATE_INVITATION', actorId: actor.id, reason: created.title }], { session });
    return created;
  });
  return { ...view(doc), path: pathFor(courseId, token) };
}
export async function disableCourseInvitation(courseId, id, actor) {
  requireCourse(courseId); objectId(id);
  return transaction(async session => {
    const doc = await Invitation.findOneAndUpdate({ _id: id, courseId }, { $set: { status: 'DISABLED' } }, { session, returnDocument: 'after' }).lean();
    if (!doc) throw fail(404, 'INVITATION_NOT_FOUND', 'Không tìm thấy link mời.');
    await Audit.create([{ courseId, action: 'DISABLE_INVITATION', actorId: actor.id, reason: doc.title }], { session });
    return view(doc);
  });
}
export async function requestCourseInvitation(courseId, token, user) {
  await findInvitation(courseId, token);
  const access = await getCourseAccess(user, courseId);
  if (access.allowed) return;
  if (access.reason === 'REVOKED') throw fail(403, 'RESTORE_REQUIRED', 'Quyền học đã bị thu hồi. Liên hệ quản trị viên để khôi phục.');
  return transaction(async session => {
    const invitation = await findInvitation(courseId, token, session);
    const active = await Invitation.updateOne({ _id: invitation._id, courseId, status: 'ACTIVE', expiresAt: { $gt: new Date() } }, { $inc: { revision: 1 } }, { session });
    if (!active.matchedCount) throw fail(410, 'INVITATION_CLOSED', 'Link mời đã hết hạn hoặc ngừng nhận yêu cầu.');
    await JoinRequest.findOneAndUpdate({ invitationId: invitation._id, userId: user.id }, {
      $setOnInsert: { courseId, invitationTitle: invitation.title, username: user.username || user.email,
        email: user.email || user.username, name: String(user.name || '').slice(0, 150), status: 'PENDING' }
    }, { session, upsert: true, returnDocument: 'after', setDefaultsOnInsert: true });
  });
}
const paging = page => Math.min(100000, Math.max(1, Number.parseInt(page, 10) || 1));
export async function listCourseInvitations(courseId, { page }) {
  requireCourse(courseId);
  const current = paging(page), filter = { courseId };
  const [docs, total] = await Promise.all([
    Invitation.find(filter).select('+tokenCipher').sort({ createdAt: -1, _id: -1 }).skip((current - 1) * 25).limit(25).lean(),
    Invitation.countDocuments(filter)
  ]);
  return { items: docs.map(doc => { const token = unseal(doc.tokenCipher); return { ...view(doc), path: token ? pathFor(courseId, token) : null }; }), total, page: current, pages: Math.max(1, Math.ceil(total / 25)) };
}
export async function listCourseRequests(courseId, { page, status = 'PENDING' }) {
  requireCourse(courseId);
  if (!['PENDING', 'APPROVED', 'REJECTED'].includes(status)) throw fail(422, 'INVALID_STATUS', 'Trạng thái không hợp lệ.');
  const current = paging(page), filter = { courseId, status };
  const [items, total] = await Promise.all([
    JoinRequest.find(filter).sort({ createdAt: -1, _id: -1 }).skip((current - 1) * 25).limit(25).lean(), JoinRequest.countDocuments(filter)
  ]);
  return { items, total, page: current, pages: Math.max(1, Math.ceil(total / 25)) };
}
export async function decideCourseRequests(courseId, { ids, decision }, actor) {
  requireCourse(courseId);
  if (!Array.isArray(ids) || !ids.length || ids.length > 100 || !['APPROVED', 'REJECTED'].includes(decision)) throw fail(422, 'INVALID_DECISION', 'Chọn từ 1 đến 100 yêu cầu và thao tác hợp lệ.');
  const uniqueIds = [...new Set(ids.map(objectId))], results = [];
  for (const id of uniqueIds) {
    try {
      await transaction(async session => {
        const request = await JoinRequest.findOne({ _id: id, courseId }).session(session).lean();
        if (!request) throw fail(404, 'REQUEST_NOT_FOUND', 'Không tìm thấy yêu cầu của khóa học này.');
        if (request.status === decision) return;
        if (request.status !== 'PENDING') throw fail(409, 'ALREADY_DECIDED', 'Yêu cầu đã được xử lý. Hãy làm mới danh sách.');
        if (decision === 'APPROVED') {
          const existing = await Enrollment.findOne({ userId: request.userId, courseId }).session(session).lean();
          if (existing?.status === 'REVOKED') throw fail(409, 'RESTORE_REQUIRED', 'Quyền đã bị thu hồi. Hãy khôi phục trong danh sách học viên trước.');
          // Preserve paid/key grants; retry never changes an existing entitlement.
          if (!existing) await grantEnrollment({ userId: request.userId, username: request.username, courseId, source: 'ADMIN', mongoSession: session });
        }
        await JoinRequest.updateOne({ _id: id, courseId, status: 'PENDING' }, { $set: { status: decision, decidedBy: actor.id, decidedAt: new Date() } }, { session });
        await Audit.create([{ courseId, action: decision === 'APPROVED' ? 'APPROVE_REQUEST' : 'REJECT_REQUEST', actorId: actor.id,
          userId: request.userId, email: request.email, reason: request.invitationTitle }], { session });
      });
      results.push({ id, success: true });
    } catch (error) {
      if (!error.status || error.status >= 500) throw error;
      results.push({ id, success: false, message: error.message, code: error.code });
    }
  }
  return results;
}
