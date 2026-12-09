import mongoose from 'mongoose';
import { LessonStats, LessonHeart, LessonView, LessonComment } from '../persistence/LessonInteraction.js';

let ready = false;
export const interactionError = (status, code, message) => Object.assign(new Error(message), { status, code });
export function requireLessonInteractionStore() {
  if (!ready || mongoose.connection.readyState !== 1) throw interactionError(503, 'LESSON_INTERACTION_UNAVAILABLE', 'Trao đổi bài học đang tạm gián đoạn. Vui lòng thử lại.');
}
export async function initializeLessonInteraction() {
  ready = false;
  if (mongoose.connection.readyState !== 1) throw interactionError(503, 'LESSON_INTERACTION_UNAVAILABLE', 'MongoDB chưa kết nối.');
  for (const model of [LessonStats, LessonHeart, LessonView, LessonComment]) {
    for (const [fields, options] of model.schema.indexes()) await model.collection.createIndex(fields, { ...options, maxTimeMS: 10000 });
  }
  ready = true;
}
export async function interactionTransaction(work) {
  requireLessonInteractionStore();
  for (let attempt = 0; attempt < 3; attempt += 1) {
    try { return await mongoose.connection.transaction(work, { readPreference: 'primary', readConcern: { level: 'snapshot' }, writeConcern: { w: 'majority' } }); }
    catch (error) { if (error.code !== 11000 || attempt === 2) throw error; }
  }
}
