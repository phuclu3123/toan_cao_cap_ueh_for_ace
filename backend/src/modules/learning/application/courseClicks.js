import mongoose from 'mongoose';
import CourseClick from '../persistence/CourseClick.js';
import { getCourseOffering, listCourseOfferings } from '../config/courseCatalog.js';

const fail = (status, code, message) => Object.assign(new Error(message), { status, code });
function requireStore() {
  if (mongoose.connection.readyState !== 1) {
    throw fail(503, 'COURSE_CLICKS_UNAVAILABLE', 'Chưa tải được lượt mở khóa học.');
  }
}

export async function getCourseClickCounts() {
  requireStore();
  const ids = listCourseOfferings().map(course => course.id);
  const rows = await CourseClick.find({ _id: { $in: ids } }).select('clickCount').lean();
  const counts = new Map(rows.map(row => [row._id, row.clickCount]));
  return Object.fromEntries(ids.map(id => [id, counts.get(id) ?? 0]));
}

export async function recordCourseClick(courseId) {
  if (!getCourseOffering(courseId)) throw fail(404, 'COURSE_NOT_FOUND', 'Khóa học không tồn tại.');
  requireStore();
  const filter = { _id: courseId }, update = { $inc: { clickCount: 1 } };
  let row;
  try {
    row = await CourseClick.findOneAndUpdate(filter, update, {
      upsert: true, returnDocument: 'after', setDefaultsOnInsert: true
    }).lean();
  } catch (error) {
    // Two first visits may race to create the counter. The losing insert still
    // represents its own click, so increment the document that just won.
    if (error.code !== 11000) throw error;
    row = await CourseClick.findOneAndUpdate(filter, update, { returnDocument: 'after' }).lean();
  }
  return { courseId, clickCount: row.clickCount };
}
