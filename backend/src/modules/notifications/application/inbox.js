import { createHash } from 'node:crypto';
import UserNotification from '../persistence/UserNotification.js';
import { NotificationPreference } from '../persistence/Delivery.js';

const preparations = new WeakMap();

// Model.init() caches its first rejection when imported before Mongo connects
// with buffering disabled. Prepare after connection and allow failed attempts
// to retry; the collection must also exist before entering a transaction.
export function prepareNotificationStore() {
  const connection = UserNotification.db;
  if (connection.readyState !== 1) {
    return Promise.reject(Object.assign(new Error('Chưa kết nối được hộp thông báo.'), { statusCode: 503 }));
  }
  const database = connection.db;
  if (preparations.has(database)) return preparations.get(database);
  const preparation = (async () => {
    try { await UserNotification.createCollection(); }
    catch (error) { if (error.code !== 48 && error.codeName !== 'NamespaceExists') throw error; }
    await UserNotification.createIndexes();
  })().catch(error => { preparations.delete(database); throw error; });
  preparations.set(database, preparation);
  return preparation;
}

/** Called with the reaction's MongoDB transaction: both persist, or neither does. */
export async function recordCommentHeart({ recipientId, actor, postId, commentId, excerpt }, session) {
  if (!recipientId || recipientId === actor.id) return;
  const id = createHash('sha256').update(`comment-heart:${postId}:${commentId}:${actor.id}`).digest('hex');
  await UserNotification.updateOne({ id }, { $setOnInsert: {
    id, recipientId, type: 'comment_reaction', title: 'Bình luận của bạn được thả tim',
    message: `${actor.name} đã thả tim bình luận của bạn${excerpt ? ': ' + excerpt : '.'}`,
    link: `/community/${encodeURIComponent(postId)}#comment-${encodeURIComponent(commentId)}`,
    postId, targetId: commentId,
    actor: { id: actor.id, name: actor.name, avatar: actor.avatar || '' },
    isRead: false, dismissedAt: null, createdAt: new Date(), updatedAt: new Date()
  } }, { upsert: true, session, timestamps: false });
}

/** Classroom changes and their inbox event share the caller's transaction. */
export async function recordClassroomNotification({ kind, eventKey, recipientId, actor, assessmentTitle, classroomId, assessmentId, attemptId }, session) {
  if (!recipientId || recipientId === actor.id) return;
  const published = kind === 'classroom_grade_published';
  if (!published && kind !== 'classroom_regrade_requested') throw new Error('Unsupported classroom notification');
  const id = createHash('sha256').update(`${kind}:${eventKey}:${recipientId}`).digest('hex');
  const link = published
    ? `/classroom/attempts/${encodeURIComponent(attemptId)}#nhan-xet-giang-vien`
    : `/classroom/${encodeURIComponent(classroomId)}/assessments/${encodeURIComponent(assessmentId)}/grade?attempt=${encodeURIComponent(attemptId)}`;
  await UserNotification.updateOne({ id }, { $setOnInsert: {
    id, recipientId, type: kind,
    title: published ? 'Bài thi đã có điểm và lời chữa' : 'Học viên đề nghị xem lại bài',
    message: published ? `Giảng viên đã công bố bản chấm cho “${assessmentTitle}”. Mở để xem điểm và nhận xét.` : `${actor.name} đề nghị xem lại bài “${assessmentTitle}”.`,
    link, targetId: attemptId, actor,
    isRead: false, dismissedAt: null, createdAt: new Date(), updatedAt: new Date()
  } }, { upsert: true, session, timestamps: false });
}

/** Web inbox only. The notification and lesson write commit together; no email job is created. */
export async function recordLessonNotification({ kind, eventKey, recipientId, actor, courseId, lessonId, commentId, rootId, courseTitle, excerpt }, session) {
  if (!recipientId || recipientId === actor.id) return;
  const titles = { lesson_comment_heart:'Bình luận của bạn được thả tim', lesson_reply:'Có người trả lời bình luận của bạn', lesson_video_heart:'Bài giảng của bạn được thả tim', lesson_comment:'Có bình luận mới trong bài giảng' };
  if (!titles[kind]) throw new Error('Unsupported lesson notification');
  const preferences = await NotificationPreference.findOne({ userId:recipientId }).session(session).select('community').lean();
  if (preferences?.community === false) return;
  const id = createHash('sha256').update(`${kind}:${eventKey}:${recipientId}`).digest('hex');
  const action = kind==='lesson_reply'?'đã trả lời bình luận của bạn':kind==='lesson_comment_heart'?'đã thả tim bình luận của bạn':kind==='lesson_video_heart'?'đã thả tim bài giảng của bạn':'đã bình luận về bài giảng';
  const params = new URLSearchParams({ lesson:lessonId, ...(commentId?{comment:commentId}:{}), ...(rootId?{thread:rootId}:{}) });
  await UserNotification.updateOne({ id }, { $setOnInsert: {
    id,recipientId,type:kind,title:titles[kind],
    message:`${actor.name} ${action} trong “${courseTitle}”${excerpt ? `: ${excerpt.slice(0,140)}` : '.'}`,
    link:`/course/${encodeURIComponent(courseId)}?${params}`,targetId:commentId || lessonId,
    actor:{id:actor.id,name:actor.name,avatar:actor.avatar || ''},isRead:false,dismissedAt:null,
    createdAt:new Date(),updatedAt:new Date()
  } }, { upsert:true,session,timestamps:false });
}
