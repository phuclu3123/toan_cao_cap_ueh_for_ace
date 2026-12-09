import express from 'express';
import { createRateLimit } from '../../../platform/http/rateLimit.js';
import { resolveSessionUser } from '../../identity/index.js';
import { getCourseAccess } from '../../access/index.js';
import { findCourseLessonContent } from '../config/courseContentCatalog.js';
import { getCourseOffering } from '../config/courseCatalog.js';
import { interactionError as fail } from '../application/lessonInteractionStore.js';
import { getLessonSummary, createLessonViewToken, lessonViewerHash, recordLessonView, setLessonHeart,
  listLessonComments, createLessonComment, editLessonComment, deleteLessonComment, getLessonCommentReaction, getLessonCommentContext } from '../application/lessonInteractions.js';

const router = express.Router();
const path = '/courses/:courseId/lessons/:lessonId';
const readLimit = createRateLimit({ namespace: 'lesson-interaction-read', windowMs: 60000, max: 150 });
const writeLimit = createRateLimit({ namespace: 'lesson-interaction-write', windowMs: 60000, max: 40 });
const publishLimit = createRateLimit({ namespace: 'lesson-comment-publish', windowMs: 60000, max: 8 });
const sendError = (error, res) => {
  const status = error.status || error.statusCode || 500;
  if (status >= 500 && status !== 503) console.error('[Lesson interaction]', error.name, error.code || 'UNEXPECTED');
  return res.status(status).json({ success: false, code: error.code || 'LESSON_INTERACTION_FAILED',
    message: status < 500 ? error.message : 'Trao đổi bài học đang tạm gián đoạn. Vui lòng thử lại.' });
};
const endpoint = work => async (req, res) => {
  res.set('Cache-Control', 'private, no-store'); res.vary('Cookie'); res.vary('Authorization');
  try {
    const { courseId, lessonId } = req.params;
    const course = getCourseOffering(courseId);
    const lesson = course && findCourseLessonContent(courseId, lessonId);
    if (!lesson || lesson.type !== 'video') throw fail(404, 'LESSON_NOT_FOUND', 'Không tìm thấy video bài học.');
    req.authUser = await resolveSessionUser(req);
    if (req.method !== 'GET' && !req.path.endsWith('/views') && !req.authUser) throw fail(401, 'AUTH_REQUIRED', 'Đăng nhập để tham gia trao đổi.');
    if (!lesson.preview) {
      if (!req.authUser) throw fail(401, 'AUTH_REQUIRED', 'Đăng nhập để mở bài học này.');
      if (!(await getCourseAccess(req.authUser, courseId)).allowed) throw fail(403, 'ENROLLMENT_REQUIRED', 'Bạn cần kích hoạt khóa học để tham gia trao đổi.');
    }
    req.lessonScope = { courseId, lessonId };
    return res.json({ success: true, data: await work(req) });
  } catch (error) { return sendError(error, res); }
};
const summary = req => getLessonSummary(req.lessonScope, req.authUser);
router.get(`${path}/engagement`, readLimit, endpoint(async req => ({ ...await summary(req), viewToken: createLessonViewToken(req.lessonScope, lessonViewerHash(req)) })));
router.post(`${path}/views`, writeLimit, endpoint(async req => {
  await recordLessonView(req.lessonScope, lessonViewerHash(req), req.body?.viewToken);
  return summary(req);
}));
router.put(`${path}/heart`, writeLimit, endpoint(async req => {
  await setLessonHeart(req.lessonScope, req.authUser, req.body?.liked);
  return summary(req);
}));
router.get(`${path}/comments`, readLimit, endpoint(req => listLessonComments(req.lessonScope, req.authUser, { cursor: req.query.cursor, sort: req.query.sort })));
router.get(`${path}/comments/:commentId/replies`, readLimit, endpoint(req => listLessonComments(req.lessonScope, req.authUser, { parentId: req.params.commentId, cursor: req.query.cursor })));
router.get(`${path}/comments/:commentId/context`,readLimit,endpoint(req=>getLessonCommentContext(req.lessonScope,req.authUser,req.params.commentId)));
router.post(`${path}/comments`, publishLimit, endpoint(async req => ({
  comment: await createLessonComment(req.lessonScope, req.authUser, req.body || {}), ...await summary(req)
})));
router.put(`${path}/comments/:commentId`, writeLimit, endpoint(async req => ({
  comment: await editLessonComment(req.lessonScope, req.authUser, req.params.commentId, req.body || {})
})));
router.delete(`${path}/comments/:commentId`, writeLimit, endpoint(async req => {
  await deleteLessonComment(req.lessonScope, req.authUser, req.params.commentId); return summary(req);
}));
router.put(`${path}/comments/:commentId/heart`, writeLimit, endpoint(async req => {
  await setLessonHeart(req.lessonScope, req.authUser, req.body?.liked, req.params.commentId);
  return getLessonCommentReaction(req.lessonScope,req.authUser,req.params.commentId);
}));
export default router;
