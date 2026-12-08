import express from 'express';
import { getCourseLessonContent } from './courseContentController.js';
import { getCourseResource } from './courseResourceController.js';

const router = express.Router();

router.get('/courses/:courseId/lessons/:lessonId/content', getCourseLessonContent);
router.get('/courses/:courseId/resources/:resourceId', getCourseResource);

export default router;
