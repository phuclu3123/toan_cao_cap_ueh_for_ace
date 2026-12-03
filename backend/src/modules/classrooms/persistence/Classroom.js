import crypto from 'node:crypto';
import mongoose from 'mongoose';

const options = { timestamps: true, autoCreate: false, autoIndex: false };
const id = () => ({ type: String, default: () => crypto.randomUUID(), required: true, unique: true });
const model = (name, definition, indexes = []) => {
  const schema = new mongoose.Schema(definition, options);
  for (const [fields, settings] of indexes) schema.index(fields, settings);
  return mongoose.models[name] || mongoose.model(name, schema);
};

export const Classroom = model('Classroom', {
  id: id(), ownerId: { type: String, required: true }, title: { type: String, required: true, maxlength: 140 },
  description: { type: String, default: '', maxlength: 2000 }, linkedCourseId: { type: String, default: null },
  status: { type: String, enum: ['ACTIVE', 'ARCHIVED'], default: 'ACTIVE' }, invitationVersion: { type: Number, default: 0 }
}, [[{ ownerId: 1, createdAt: -1 }, {}]]);

export const ClassroomMember = model('ClassroomMember', {
  id: id(), classroomId: { type: String, required: true }, userId: { type: String, required: true },
  email: { type: String, required: true }, name: String,
  status: { type: String, enum: ['ACTIVE', 'PENDING', 'REVOKED'], required: true },
  joinedAt: Date, decidedBy: String, reason: { type: String, maxlength: 500, default: '' }
}, [[{ classroomId: 1, userId: 1 }, { unique: true }], [{ userId: 1, status: 1 }, {}]]);

export const ClassroomInvitation = model('ClassroomInvitation', {
  id: id(), classroomId: { type: String, required: true }, email: { type: String, default: null },
  kind: { type: String, enum: ['EMAIL', 'LINK'], required: true },
  tokenHash: { type: String, required: true, unique: true, select: false },
  tokenCiphertext: { type: String, select: false },
  status: { type: String, enum: ['ACTIVE', 'USED', 'REVOKED'], default: 'ACTIVE' },
  expiresAt: { type: Date, required: true }, claimedBy: String, createdBy: String
}, [[{ email: 1, status: 1 }, {}], [{ classroomId: 1, kind: 1 }, {}]]);

export const ClassroomAssessment = model('ClassroomAssessment', {
  id: id(), classroomId: { type: String, required: true }, title: { type: String, required: true, maxlength: 180 },
  instructions: { type: String, default: '', maxlength: 6000 },
  templateKey: { type: String, default: null },
  durationMinutes: { type: Number, default: 90, min: 75, max: 120 }, opensAt: Date, closesAt: Date,
  status: { type: String, enum: ['DRAFT', 'OPEN', 'CLOSED'], default: 'DRAFT' },
  version: { type: Number, default: 1 }, admissionVersion: { type: Number, default: 0 }, questions: { type: [mongoose.Schema.Types.Mixed], default: [] },
  solutionsReleased: { type: Boolean, default: false }, mcReviewMode: { type: String, enum: ['AFTER_SUBMIT','ON_RELEASE','HIDDEN'], default: 'AFTER_SUBMIT' }, publishedAt: Date,
  deletedAt: { type: Date, default: null }, deletedBy: String
}, [[{ classroomId: 1, createdAt: -1 }, {}], [{ classroomId: 1, templateKey: 1 }, { unique: true, partialFilterExpression: { templateKey: { $type: 'string' } } }]]);

const attachment = new mongoose.Schema({
  id: { type: String, required: true }, storageId: { type: mongoose.Schema.Types.ObjectId, required: true },
  questionId: { type: String, required: true }, name: String, mime: String, size: Number, uploadedAt: Date
}, { _id: false });

export const ClassroomAttempt = model('ClassroomAttempt', {
  id: id(), classroomId: { type: String, required: true }, assessmentId: { type: String, required: true },
  userId: { type: String, required: true }, studentName: String, email: String,
  status: { type: String, enum: ['IN_PROGRESS', 'SUBMITTED'], default: 'IN_PROGRESS' },
  startedAt: { type: Date, required: true }, deadlineAt: { type: Date, required: true }, submittedAt: Date,
  submissionReason: { type: String, enum: ['MANUAL', 'TIME'] },
  snapshot: { type: mongoose.Schema.Types.Mixed, required: true },
  answers: { type: mongoose.Schema.Types.Mixed, default: {} }, answerVersion: { type: Number, default: 0 },
  files: { type: [attachment], default: [] }, fileBytes: { type: Number, default: 0 },
  mcScore: { type: Number, default: null },
  grading: { type: mongoose.Schema.Types.Mixed, default: () => ({ scores: {}, feedback: {}, annotations: [], note: '' }) },
  gradeVersion: { type: Number, default: 0 }, gradeState: { type: String, enum: ['DRAFT', 'PUBLISHED'], default: 'DRAFT' },
  publishedGrading: { type: mongoose.Schema.Types.Mixed, default: null }, publishedGradeVersion: { type: Number, default: null },
  gradedBy: String, gradePublishedAt: Date, regradeRequest: { type: mongoose.Schema.Types.Mixed, default: null }
}, [[{ assessmentId: 1, userId: 1 }, { unique: true }], [{ status: 1, deadlineAt: 1 }, {}], [{ classroomId: 1, userId: 1 }, {}]]);

export const ClassroomAudit = model('ClassroomAudit', {
  classroomId: String, assessmentId: String, attemptId: String, actorId: String,
  action: { type: String, required: true }, details: mongoose.Schema.Types.Mixed
}, [[{ classroomId: 1, createdAt: -1 }, {}], [{ attemptId: 1, createdAt: -1 }, {}]]);

let preparation;
export async function prepareClassroomStore() {
  if (mongoose.connection.readyState !== 1) throw Object.assign(new Error('Lớp học chưa kết nối dữ liệu. Vui lòng thử lại.'), { statusCode: 503, code: 'CLASSROOM_UNAVAILABLE' });
  if (!preparation) preparation = (async () => {
    for (const entry of [Classroom, ClassroomMember, ClassroomInvitation, ClassroomAssessment, ClassroomAttempt, ClassroomAudit]) {
      await entry.createCollection();
      await entry.createIndexes();
    }
  })().catch(error => { preparation = undefined; throw error; });
  return preparation;
}
