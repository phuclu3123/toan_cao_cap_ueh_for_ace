import express from 'express';
import { getCourseLessonContent } from './courseContentController.js';
import { getCourseResource } from './courseResourceController.js';
import lessonInteractionRoutes from './lessonInteractionRoutes.js';
import studyProgressRoutes from './studyProgressRoutes.js';
import courseClickRoutes from './courseClickRoutes.js';

const router = express.Router();
router.use(lessonInteractionRoutes);
router.use(studyProgressRoutes);
router.use(courseClickRoutes);

router.get('/courses/:courseId/lessons/:lessonId/content', getCourseLessonContent);
router.get('/courses/:courseId/resources/:resourceId', getCourseResource);

export default router;
