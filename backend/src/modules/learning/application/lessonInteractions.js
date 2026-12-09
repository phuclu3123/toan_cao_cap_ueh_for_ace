import crypto from 'node:crypto';
import { hasOwnerRole, findOwnerAccount } from '../../identity/index.js';
import { prepareNotificationStore, recordLessonNotification } from '../../notifications/index.js';
import { getCourseOffering } from '../config/courseCatalog.js';
import { LessonStats, LessonHeart, LessonView, LessonComment } from '../persistence/LessonInteraction.js';
import { interactionError as fail, requireLessonInteractionStore, interactionTransaction as transaction } from './lessonInteractionStore.js';

const id = value => {
  if (typeof value !== 'string' || !/^[a-f\d]{24}$/i.test(value)) throw fail(422, 'INVALID_COMMENT', 'Bình luận không hợp lệ.');
  return value.toLowerCase();
};
const text = value => {
  if (typeof value !== 'string' || value.length > 3000) throw fail(422, 'INVALID_CONTENT', 'Bình luận tối đa 3.000 ký tự.');
  const clean = value.replace(/\r\n?/g, '\n').replace(/[\u0000-\u0008\u000b\u000c\u000e-\u001f\u007f]/g, '').trim();
  if (!clean) throw fail(422, 'EMPTY_COMMENT', 'Nhập nội dung bình luận.');
  return clean;
};
const secret = () => {
  const value = process.env.SESSION_SECRET || process.env.OTP_SECRET || process.env.JWT_SECRET;
  if (!value) throw fail(503, 'VIEW_TRACKING_UNAVAILABLE', 'Bộ đếm lượt xem chưa sẵn sàng.');
  return value;
};
const sign = value => crypto.createHmac('sha256', secret()).update(`m4a:lesson-view:v1:${value}`).digest('base64url');
export function lessonViewerHash(req) {
  const identity = req.authUser?.id ? `user:${req.authUser.id}` : `guest:${req.ip}:${String(req.get('user-agent') || '').slice(0, 500)}`;
  return sign(identity);
}
export function createLessonViewToken(scope, actorHash) {
  const data = Buffer.from(JSON.stringify({ ...scope, actorHash, at: Date.now() })).toString('base64url');
  return `${data}.${sign(data)}`;
}
function verifyViewToken(scope, actorHash, token) {
  if (typeof token !== 'string' || token.length > 1500) throw fail(422, 'INVALID_VIEW_TOKEN', 'Phiên xem không hợp lệ. Hãy mở lại bài học.');
  const parts = token.split('.');
  const expected = Buffer.from(sign(parts[0] || ''));
  const actual = Buffer.from(parts[1] || '');
  if (parts.length !== 2 || actual.length !== expected.length || !crypto.timingSafeEqual(actual, expected)) throw fail(422, 'INVALID_VIEW_TOKEN', 'Phiên xem không hợp lệ.');
  let data;
  try { data = JSON.parse(Buffer.from(parts[0], 'base64url').toString()); }
  catch { throw fail(422, 'INVALID_VIEW_TOKEN', 'Phiên xem không hợp lệ.'); }
  if (data?.courseId !== scope.courseId || data?.lessonId !== scope.lessonId || data?.actorHash !== actorHash || !Number.isFinite(data?.at)) throw fail(422, 'INVALID_VIEW_TOKEN', 'Phiên xem không hợp lệ.');
  const elapsed = Date.now() - data.at;
  if (elapsed < 30000) throw fail(409, 'VIEW_TOO_EARLY', 'Chưa đủ thời gian ghi nhận lượt xem.');
  if (elapsed > 6 * 3600000) throw fail(422, 'VIEW_TOKEN_EXPIRED', 'Phiên ghi nhận lượt xem đã hết hạn.');
}
const summary = (stats, liked = false) => ({ viewCount: stats?.viewCount || 0, heartCount: stats?.heartCount || 0, commentCount: stats?.commentCount || 0, liked });
export async function getLessonSummary(scope, user) {
  requireLessonInteractionStore();
  const [stats, liked] = await Promise.all([
    LessonStats.findOne(scope).lean(), user ? LessonHeart.exists({ ...scope, targetId: 'video', userId: user.id }) : false
  ]);
  return summary(stats, Boolean(liked));
}
export async function recordLessonView(scope, actorHash, token) {
  verifyViewToken(scope, actorHash, token);
  await transaction(async session => {
    const day = new Date(Date.now()).toISOString().slice(0, 10);
    // A rolling 24-hour window also prevents a second view around midnight.
    const exists = await LessonView.exists({ ...scope, actorHash, createdAt: { $gte: new Date(Date.now() - 86400000) } }).session(session);
    if (exists) return;
    await LessonView.create([{ ...scope, actorHash, day, expiresAt: new Date(Date.now() + 7 * 86400000) }], { session });
    await LessonStats.updateOne(scope, { $inc: { viewCount: 1 } }, { session, upsert: true, setDefaultsOnInsert: true });
  });
}
export async function setLessonHeart(scope, user, liked, commentId = null) {
  if (typeof liked !== 'boolean') throw fail(422, 'INVALID_REACTION', 'Trạng thái tim không hợp lệ.');
  const targetId = commentId ? id(commentId) : 'video';
  await prepareNotificationStore();
  await transaction(async session => {
    const comment = commentId ? await LessonComment.findOne({ ...scope, _id:targetId,status:'ACTIVE' }).session(session).lean() : null;
    if (commentId && !comment) throw fail(404, 'COMMENT_NOT_FOUND', 'Bình luận đã bị xóa hoặc không tồn tại.');
    const filter = { ...scope, targetId, userId: user.id };
    const existing = await LessonHeart.findOne(filter).session(session).lean();
    if (Boolean(existing) === liked) return;
    if (liked) await LessonHeart.create([filter], { session });
    else await LessonHeart.deleteOne(filter, { session });
    if (commentId) await LessonComment.updateOne({ ...scope, _id: commentId }, { $inc: { heartCount: liked ? 1 : -1 } }, { session });
    else await LessonStats.updateOne(scope, { $inc: { heartCount: liked ? 1 : -1 } }, { session, upsert: true, setDefaultsOnInsert: true });
    if (liked) {
      const recipientId = comment?.userId || (await findOwnerAccount(session))?.id;
      await recordLessonNotification({kind:comment?'lesson_comment_heart':'lesson_video_heart',eventKey:`${scope.courseId}:${scope.lessonId}:${targetId}:${user.id}`,recipientId,actor:user,...scope,
        commentId:comment ? targetId : null,rootId:comment ? String(comment.parentId || comment._id) : null,
        courseTitle:getCourseOffering(scope.courseId)?.title || 'Khóa học M4A',excerpt:comment?.content},session);
    }
  });
}
const authorFor = user => ({
  name: String(user.name || 'Học viên M4A').slice(0, 150),
  avatar: typeof user.avatar === 'string' && /^https?:\/\//i.test(user.avatar) ? user.avatar.slice(0, 2048) : '',
  isInstructor: hasOwnerRole(user)
});
const serialize = (doc, user, likedIds = new Set()) => ({
  id: String(doc._id), author: { ...doc.author, id: doc.userId },
  content: doc.status === 'DELETED' ? '' : doc.content, deleted: doc.status === 'DELETED',
  parentId: doc.parentId ? String(doc.parentId) : null, replyToName: doc.replyToName,
  replyCount: doc.replyCount || 0, heartCount: doc.heartCount || 0,
  liked: likedIds.has(String(doc._id)), canEdit: Boolean(user && user.id === doc.userId),
  canDelete: Boolean(user && (user.id === doc.userId || hasOwnerRole(user))),
  createdAt: doc.createdAt, editedAt: doc.editedAt
});
async function serializeComments(scope, docs, user) {
  const hearts = user && docs.length ? await LessonHeart.find({ ...scope, userId: user.id, targetId: { $in: docs.map(doc => String(doc._id)) } }).select('targetId').lean() : [];
  const liked = new Set(hearts.map(heart => heart.targetId));
  return docs.map(doc => serialize(doc, user, liked));
}
export async function listLessonComments(scope, user, { cursor, sort = 'newest', parentId } = {}) {
  requireLessonInteractionStore();
  if (!['newest', 'oldest'].includes(sort)) throw fail(422, 'INVALID_SORT', 'Thứ tự bình luận không hợp lệ.');
  const replies = Boolean(parentId), ascending = replies || sort === 'oldest';
  const filter = { ...scope, parentId: replies ? id(parentId) : null };
  if (replies) {
    if (!await LessonComment.exists({ ...scope, _id: parentId, parentId: null })) throw fail(404, 'COMMENT_NOT_FOUND', 'Không tìm thấy cuộc trao đổi.');
    filter.status = 'ACTIVE';
  } else filter.$or = [{ status: 'ACTIVE' }, { replyCount: { $gt: 0 } }];
  if (cursor) filter._id = { [ascending ? '$gt' : '$lt']: id(cursor) };
  const docs = await LessonComment.find(filter).sort({ _id: ascending ? 1 : -1 }).limit(11).lean();
  const hasMore = docs.length > 10;
  const visible = docs.slice(0, 10);
  return { items: await serializeComments(scope, visible, user), nextCursor: hasMore ? String(visible.at(-1)._id) : null };
}
export async function createLessonComment(scope, user, input) {
  const content = text(input.content), replyToId = input.parentId == null ? null : id(input.parentId);
  // Client UUID makes a retry after a lost response safe, including count updates.
  if (typeof input.requestId !== 'string' || !/^[a-f\d-]{36}$/i.test(input.requestId)) throw fail(422, 'INVALID_REQUEST', 'Mã gửi bình luận không hợp lệ.');
  const requestId = input.requestId.toLowerCase();
  await prepareNotificationStore();
  return transaction(async session => {
    const existing = await LessonComment.findOne({ ...scope, userId: user.id, requestId }).session(session).lean();
    if (existing) return serialize(existing, user);
    let rootId = null, replyToName = '', recipientId = null;
    if (replyToId) {
      const parent = await LessonComment.findOne({ ...scope, _id: replyToId, status: 'ACTIVE' }).session(session).lean();
      if (!parent) throw fail(404, 'COMMENT_NOT_FOUND', 'Bình luận bạn muốn trả lời đã bị xóa.');
      rootId = parent.parentId || parent._id; replyToName = parent.author.name;
      recipientId = parent.userId;
      await LessonComment.updateOne({ ...scope, _id: rootId }, { $inc: { replyCount: 1 } }, { session });
    }
    const [doc] = await LessonComment.create([{ ...scope, requestId, userId: user.id, author: authorFor(user), content, parentId: rootId, replyToId, replyToName }], { session });
    await LessonStats.updateOne(scope, { $inc: { commentCount: 1 } }, { session, upsert: true, setDefaultsOnInsert: true });
    if (!replyToId) recipientId = (await findOwnerAccount(session))?.id;
    await recordLessonNotification({kind:replyToId?'lesson_reply':'lesson_comment',eventKey:String(doc._id),recipientId,actor:user,...scope,commentId:String(doc._id),rootId:String(rootId || doc._id),courseTitle:getCourseOffering(scope.courseId)?.title || 'Khóa học M4A',excerpt:content},session);
    return serialize(doc.toObject(), user);
  });
}

export async function getLessonCommentContext(scope, user, commentId) {
  requireLessonInteractionStore();
  const target = await LessonComment.findOne({ ...scope,_id:id(commentId) }).lean();
  if (!target || (target.status==='DELETED' && !target.replyCount)) throw fail(404,'COMMENT_NOT_FOUND','Bình luận này đã được xóa.');
  const root = target.parentId ? await LessonComment.findOne({ ...scope,_id:target.parentId }).lean() : target;
  if (!root) throw fail(404,'COMMENT_NOT_FOUND','Không tìm thấy cuộc trao đổi.');
  const items = await serializeComments(scope,target.parentId?[root,target]:[root],user);
  return { root:items[0],target:items.at(-1) };
}

export async function getLessonCommentReaction(scope,user,commentId) {
  const targetId=id(commentId);
  const [doc,liked]=await Promise.all([
    LessonComment.findOne({...scope,_id:targetId}).select('heartCount').lean(),
    LessonHeart.exists({...scope,targetId,userId:user.id})
  ]);
  return {id:targetId,heartCount:doc?.heartCount || 0,liked:Boolean(liked)};
}
export async function editLessonComment(scope, user, commentId, input) {
  const content = text(input.content);
  return transaction(async session => {
    const doc = await LessonComment.findOne({ ...scope, _id: id(commentId), status: 'ACTIVE' }).session(session);
    if (!doc) throw fail(404, 'COMMENT_NOT_FOUND', 'Bình luận không tồn tại.');
    if (doc.userId !== user.id) throw fail(403, 'COMMENT_FORBIDDEN', 'Bạn chỉ có thể sửa bình luận của mình.');
    doc.content = content; doc.editedAt = new Date(); await doc.save({ session });
    const liked = await LessonHeart.exists({ ...scope, targetId: String(doc._id), userId: user.id }).session(session);
    return serialize(doc.toObject(), user, new Set(liked ? [String(doc._id)] : []));
  });
}
export async function deleteLessonComment(scope, user, commentId) {
  return transaction(async session => {
    const doc = await LessonComment.findOne({ ...scope, _id: id(commentId) }).session(session).lean();
    if (!doc) throw fail(404, 'COMMENT_NOT_FOUND', 'Bình luận không tồn tại.');
    if (doc.userId !== user.id && !hasOwnerRole(user)) throw fail(403, 'COMMENT_FORBIDDEN', 'Bạn không có quyền xóa bình luận này.');
    if (doc.status === 'DELETED') return;
    await LessonComment.updateOne({ ...scope, _id: doc._id }, { $set: { status: 'DELETED', content: '', heartCount: 0 } }, { session });
    await LessonHeart.deleteMany({ ...scope, targetId: String(doc._id) }, { session });
    if (doc.parentId) await LessonComment.updateOne({ ...scope, _id: doc.parentId }, { $inc: { replyCount: -1 } }, { session });
    await LessonStats.updateOne(scope, { $inc: { commentCount: -1 } }, { session });
  });
}
