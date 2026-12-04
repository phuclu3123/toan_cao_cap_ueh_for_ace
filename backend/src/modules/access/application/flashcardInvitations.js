import crypto from 'node:crypto';
import Invitation from '../persistence/FlashcardInvitation.js';
import JoinRequest from '../persistence/FlashcardJoinRequest.js';
import Access from '../persistence/FlashcardAccess.js';
import Audit from '../persistence/FlashcardAudit.js';
import { accessError, effectiveStatus, futureDate, getFlashcardAccess, transaction } from './flashcardAccess.js';

const hash = value => crypto.createHash('sha256').update(value).digest('hex');
const objectId = value => {
  if (typeof value !== 'string' || !/^[a-f0-9]{24}$/i.test(value)) throw accessError(422, 'INVALID_ID', 'Mã không hợp lệ.');
  return value;
};
const encryptionKey = () => {
  const secret = process.env.FLASHCARD_INVITE_SECRET || process.env.OTP_SECRET || process.env.SESSION_SECRET || process.env.JWT_SECRET;
  if (!secret) throw accessError(503, 'INVITE_SECRET_REQUIRED', 'Chưa cấu hình khóa bảo vệ link mời.');
  return crypto.createHash('sha256').update('m4a:flashcard-invitation:v1:').update(secret).digest();
};
function seal(token) {
  const iv = crypto.randomBytes(12), cipher = crypto.createCipheriv('aes-256-gcm', encryptionKey(), iv);
  const encrypted = Buffer.concat([cipher.update(token, 'utf8'), cipher.final()]);
  return [iv, cipher.getAuthTag(), encrypted].map(part => part.toString('base64url')).join('.');
}
function unseal(value) {
  try {
    const [iv, tag, encrypted] = value.split('.').map(part => Buffer.from(part, 'base64url'));
    const cipher = crypto.createDecipheriv('aes-256-gcm', encryptionKey(), iv); cipher.setAuthTag(tag);
    return Buffer.concat([cipher.update(encrypted), cipher.final()]).toString('utf8');
  } catch { return null; }
}
const view = doc => ({ id: String(doc._id), title: doc.title, expiresAt: doc.expiresAt,
  accessDays: doc.accessDays, status: doc.status === 'DISABLED' ? 'DISABLED' : new Date(doc.expiresAt) <= new Date() ? 'EXPIRED' : 'ACTIVE', createdAt: doc.createdAt });
async function findInvitation(token, session = null) {
  if (typeof token !== 'string' || !/^[A-Za-z0-9_-]{43}$/.test(token)) throw accessError(404, 'INVITATION_NOT_FOUND', 'Không tìm thấy link mời này.');
  const doc = await Invitation.findOne({ tokenHash: hash(token) }).session(session).lean();
  if (!doc) throw accessError(404, 'INVITATION_NOT_FOUND', 'Không tìm thấy link mời này.');
  return doc;
}
export async function previewFlashcardInvitation(token) { return view(await findInvitation(token)); }
export async function flashcardInvitationState(token, user) {
  const invitation = await findInvitation(token);
  const [request, access] = await Promise.all([
    JoinRequest.findOne({ invitationId: invitation._id, userId: user.id }).select('status createdAt decidedAt').lean(),
    getFlashcardAccess(user),
  ]);
  return { invitation: view(invitation), request, access };
}
export async function createFlashcardInvitation(input, actor) {
  if (typeof input.title !== 'string' || !input.title.trim() || input.title.length > 100) throw accessError(422, 'INVALID_TITLE', 'Nhập tên link mời, tối đa 100 ký tự.');
  const expiresAt = futureDate(input.expiresAt) || new Date(Date.now() + 7 * 86400000);
  const accessDays = input.accessDays === '' || input.accessDays == null ? null : input.accessDays;
  if (accessDays !== null && (!Number.isInteger(accessDays) || accessDays < 1 || accessDays > 3650)) throw accessError(422, 'INVALID_DAYS', 'Thời hạn quyền từ 1 đến 3.650 ngày hoặc để trống.');
  const token = crypto.randomBytes(32).toString('base64url');
  const tokenCipher = seal(token);
  const doc = await transaction(async session => {
    const [created] = await Invitation.create([{ title: input.title.trim(), tokenHash: hash(token), tokenCipher, expiresAt, accessDays, createdBy: actor.id }], { session });
    await Audit.create([{ action: 'CREATE_INVITATION', actorId: actor.id, reason: created.title }], { session });
    return created;
  });
  return { ...view(doc), path: `/flashcards/join/${token}` };
}
export async function disableFlashcardInvitation(id, actor) {
  objectId(id);
  return transaction(async session => {
    const invitation = await Invitation.findByIdAndUpdate(id, { $set: { status: 'DISABLED' } }, { session, returnDocument: 'after' }).lean();
    if (!invitation) throw accessError(404, 'INVITATION_NOT_FOUND', 'Không tìm thấy link mời.');
    await Audit.create([{ action: 'DISABLE_INVITATION', actorId: actor.id, reason: invitation.title }], { session });
    return view(invitation);
  });
}
export async function requestFlashcardInvitation(token, user) {
  const access = await getFlashcardAccess(user);
  if (access.allowed) return { alreadyAllowed: true };
  if (access.status === 'REVOKED') throw accessError(403, 'RESTORE_REQUIRED', 'Quyền đã bị thu hồi. Vui lòng liên hệ quản trị viên để khôi phục.');
  return transaction(async session => {
    const invitation = await findInvitation(token, session);
    if (view(invitation).status !== 'ACTIVE') throw accessError(410, 'INVITATION_CLOSED', 'Link mời đã hết hạn hoặc ngừng nhận yêu cầu.');
    // The write serializes a simultaneous disable with this request transaction.
    const active = await Invitation.updateOne({ _id: invitation._id, status: 'ACTIVE', expiresAt: { $gt: new Date() } }, { $inc: { revision: 1 } }, { session });
    if (!active.matchedCount) throw accessError(410, 'INVITATION_CLOSED', 'Link mời đã ngừng nhận yêu cầu.');
    const request = await JoinRequest.findOneAndUpdate({ invitationId: invitation._id, userId: user.id }, {
      $setOnInsert: { invitationTitle: invitation.title, email: user.email || user.username, name: String(user.name || '').slice(0, 150), status: 'PENDING' },
    }, { session, upsert: true, returnDocument: 'after', setDefaultsOnInsert: true }).lean();
    return { request: { status: request.status, createdAt: request.createdAt, decidedAt: request.decidedAt } };
  });
}
const paging = page => Math.min(100000, Math.max(1, Number.parseInt(page, 10) || 1));
export async function listFlashcardInvitations({ page }) {
  const current = paging(page);
  const [docs, total] = await Promise.all([Invitation.find().select('+tokenCipher').sort({ createdAt: -1, _id: -1 }).skip((current - 1) * 25).limit(25).lean(), Invitation.countDocuments()]);
  return { items: docs.map(doc => { const token = unseal(doc.tokenCipher); return { ...view(doc), path: token ? `/flashcards/join/${token}` : null }; }), total, page: current, pages: Math.max(1, Math.ceil(total / 25)) };
}
export async function listFlashcardRequests({ page, status = 'PENDING' }) {
  if (!['PENDING', 'APPROVED', 'REJECTED'].includes(status)) throw accessError(422, 'INVALID_STATUS', 'Trạng thái không hợp lệ.');
  const current = paging(page), filter = { status };
  const [items, total] = await Promise.all([JoinRequest.find(filter).sort({ createdAt: -1, _id: -1 }).skip((current - 1) * 25).limit(25).lean(), JoinRequest.countDocuments(filter)]);
  return { items, total, page: current, pages: Math.max(1, Math.ceil(total / 25)) };
}
export async function decideFlashcardRequests({ ids, decision }, actor) {
  if (!Array.isArray(ids) || !ids.length || ids.length > 100 || !['APPROVED', 'REJECTED'].includes(decision)) throw accessError(422, 'INVALID_DECISION', 'Chọn từ 1 đến 100 yêu cầu và thao tác hợp lệ.');
  const uniqueIds = [...new Set(ids.map(objectId))], results = [];
  for (const id of uniqueIds) {
    try {
      await transaction(async session => {
        const request = await JoinRequest.findById(id).session(session).lean();
        if (!request) throw accessError(404, 'REQUEST_NOT_FOUND', 'Không tìm thấy yêu cầu.');
        if (request.status === decision) return; // Safe retry after a lost response.
        if (request.status !== 'PENDING') throw accessError(409, 'ALREADY_DECIDED', 'Yêu cầu đã được xử lý. Hãy làm mới danh sách.');
        const now = new Date();
        if (decision === 'APPROVED') {
          const invitation = await Invitation.findById(request.invitationId).session(session).lean();
          if (!invitation) throw accessError(404, 'INVITATION_NOT_FOUND', 'Không tìm thấy link của yêu cầu.');
          const existing = await Access.findOne({ userId: request.userId }).session(session).lean();
          if (existing?.status === 'REVOKED') throw accessError(409, 'RESTORE_REQUIRED', 'Tài khoản đã bị thu hồi; dùng Khôi phục trong danh sách quyền trước.');
          // Do not shorten or replace an existing valid grant.
          if (effectiveStatus(existing) !== 'ACTIVE') await Access.findOneAndUpdate({ userId: request.userId }, {
            $set: { email: request.email, status: 'ACTIVE', source: 'INVITATION', grantedAt: now, grantedBy: actor.id, revokedAt: null,
              expiresAt: invitation.accessDays ? new Date(now.getTime() + invitation.accessDays * 86400000) : null },
            $inc: { revision: 1 },
          }, { session, upsert: true, setDefaultsOnInsert: false });
        }
        await JoinRequest.updateOne({ _id: id, status: 'PENDING' }, { $set: { status: decision, decidedBy: actor.id, decidedAt: now } }, { session });
        await Audit.create([{ action: decision === 'APPROVED' ? 'APPROVE_REQUEST' : 'REJECT_REQUEST', actorId: actor.id, userId: request.userId, email: request.email, reason: request.invitationTitle }], { session });
      });
      results.push({ id, success: true });
    } catch (error) {
      if (!error.status || error.status >= 500) throw error;
      results.push({ id, success: false, message: error.message, code: error.code });
    }
  }
  return results;
}
