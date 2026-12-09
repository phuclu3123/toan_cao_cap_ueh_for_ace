import express from 'express';
import { createRateLimit } from '../../../platform/http/rateLimit.js';
import { getCourseClickCounts, recordCourseClick } from '../application/courseClicks.js';

const router = express.Router();
const limit = createRateLimit({ namespace: 'course-clicks', windowMs: 60000, max: 150 });
const handle = work => async (req, res) => {
  res.set('Cache-Control', 'no-store');
  try {
    res.json({ success: true, data: await work(req) });
  } catch (error) {
    const status = error.status || 503;
    res.status(status).json({ success: false, code: error.code || 'COURSE_CLICKS_UNAVAILABLE',
      message: status < 500 ? error.message : 'Chưa tải được lượt mở khóa học.' });
  }
};

router.get('/courses/click-counts', limit, handle(() => getCourseClickCounts()));
router.post('/courses/:courseId/clicks', limit, handle(req => recordCourseClick(req.params.courseId)));
export default router;
