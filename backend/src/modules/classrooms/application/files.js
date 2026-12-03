import crypto from 'node:crypto';
import { Readable } from 'node:stream';
import { pipeline } from 'node:stream/promises';
import mongoose from 'mongoose';
import { ClassroomAttempt } from '../persistence/Classroom.js';
import { attemptAccess } from './assessments.js';
import { fail, identity } from './policy.js';

export const MAX_FILE_BYTES = 20 * 1024 * 1024;
const MAX_ATTEMPT_BYTES = 80 * 1024 * 1024;
const bucket = () => new mongoose.mongo.GridFSBucket(mongoose.connection.db, { bucketName: 'classroomFiles' });
function verifiedMime(buffer, supplied) {
  const types = {
    'application/pdf': buffer.subarray(0, 5).toString() === '%PDF-',
    'image/jpeg': buffer[0] === 255 && buffer[1] === 216 && buffer[2] === 255,
    'image/png': buffer.subarray(0, 8).equals(Buffer.from([137, 80, 78, 71, 13, 10, 26, 10])),
    'image/webp': buffer.subarray(0, 4).toString() === 'RIFF' && buffer.subarray(8, 12).toString() === 'WEBP'
  };
  if (!types[supplied]) throw fail(415, 'UNSUPPORTED_SUBMISSION_FILE', 'Chọn ảnh JPG, PNG, WebP hoặc PDF hợp lệ. Ảnh HEIC cần đổi sang JPG trước.');
  return supplied;
}

export async function uploadSubmissionFile(attemptId, questionId, user, buffer, mime, originalName) {
  const { attempt, teacher } = await attemptAccess(attemptId, user);
  if (teacher || attempt.userId !== identity(user) || attempt.status !== 'IN_PROGRESS') throw fail(409, 'ATTEMPT_LOCKED', 'Chỉ học viên đang làm bài được thêm tệp.');
  if (!attempt.snapshot.questions.some(row => row.id === questionId && row.type === 'ESSAY')) throw fail(422, 'ESSAY_NOT_FOUND', 'Tệp cần được gắn đúng câu tự luận.');
  if (!Buffer.isBuffer(buffer) || !buffer.length || buffer.length > MAX_FILE_BYTES) throw fail(413, 'SUBMISSION_FILE_TOO_LARGE', 'Mỗi tệp tối đa 20 MB.');
  verifiedMime(buffer, mime);
  let name;
  try { name = decodeURIComponent(String(originalName || 'Bai-lam')).split(/[\\/]/).at(-1).replace(/[\r\n\x00-\x1f]/g, '').slice(0, 180); }
  catch { throw fail(422, 'INVALID_FILENAME', 'Tên tệp không hợp lệ.'); }
  const store = bucket(), fileId = crypto.randomUUID();
  const stream = store.openUploadStream(fileId, { metadata: { attemptId, questionId, ownerId: identity(user), mime } });
  try {
    await pipeline(Readable.from(buffer), stream);
    await attemptAccess(attemptId, user); // Recheck membership after a long upload.
    const attachment = { id: fileId, storageId: stream.id, questionId, name: name || 'Bai-lam', mime, size: buffer.length, uploadedAt: new Date() };
    const row = await ClassroomAttempt.findOneAndUpdate({
      id: attemptId, userId: identity(user), status: 'IN_PROGRESS', deadlineAt: { $gt: new Date() },
      fileBytes: { $lte: MAX_ATTEMPT_BYTES - buffer.length },
      $expr: { $lt: [{ $size: { $filter: { input: '$files', as: 'file', cond: { $eq: ['$$file.questionId', questionId] } } } }, 8] }
    }, { $push: { files: attachment }, $inc: { fileBytes: buffer.length } }, { returnDocument: 'after', runValidators: true }).select('id').lean();
    if (!row) throw fail(409, 'SUBMISSION_UPLOAD_CLOSED', 'Bài đã hết giờ, đã nộp hoặc vượt giới hạn 8 tệp/câu, 80 MB/bài.');
    const { storageId, ...visible } = attachment;
    return visible;
  } catch (error) {
    await store.delete(stream.id).catch(() => {});
    throw error;
  }
}

export async function removeSubmissionFile(attemptId, fileId, user) {
  const { attempt, teacher } = await attemptAccess(attemptId, user);
  if (teacher || attempt.status !== 'IN_PROGRESS') throw fail(409, 'ATTEMPT_LOCKED', 'Bài đã nộp hoặc hết giờ nên không thể xóa tệp.');
  const file = attempt.files.find(row => row.id === fileId);
  if (!file) throw fail(404, 'SUBMISSION_FILE_NOT_FOUND', 'Không tìm thấy tệp.');
  const row = await ClassroomAttempt.findOneAndUpdate({ id: attemptId, userId: identity(user), status: 'IN_PROGRESS', deadlineAt: { $gt: new Date() }, 'files.id': fileId }, { $pull: { files: { id: fileId } }, $inc: { fileBytes: -file.size } }, { returnDocument: 'after' }).select('id').lean();
  if (!row) throw fail(409, 'ATTEMPT_LOCKED', 'Bài đã nộp, hết giờ hoặc tệp đã được xóa ở nơi khác.');
  await bucket().delete(file.storageId).catch(error => console.error('[Classroom file cleanup]', error.code || error.name));
  return { removed: true };
}

export async function readSubmissionFile(attemptId, fileId, user) {
  const { attempt } = await attemptAccess(attemptId, user);
  const file = attempt.files.find(row => row.id === fileId);
  if (!file) throw fail(404, 'SUBMISSION_FILE_NOT_FOUND', 'Không tìm thấy tệp bài làm.');
  return { file, stream: bucket().openDownloadStream(file.storageId) };
}
