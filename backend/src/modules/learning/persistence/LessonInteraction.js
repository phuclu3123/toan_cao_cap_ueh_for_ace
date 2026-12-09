import mongoose from 'mongoose';

const options = { timestamps: true, autoCreate: false, autoIndex: false };
const scope = { courseId: { type: String, required: true }, lessonId: { type: String, required: true } };
const statsSchema = new mongoose.Schema({
  ...scope,
  viewCount: { type: Number, default: 0, min: 0 },
  heartCount: { type: Number, default: 0, min: 0 },
  commentCount: { type: Number, default: 0, min: 0 }
}, options);
statsSchema.index({ courseId: 1, lessonId: 1 }, { unique: true });

const heartSchema = new mongoose.Schema({
  ...scope, targetId: { type: String, required: true }, userId: { type: String, required: true }
}, options);
heartSchema.index({ courseId: 1, lessonId: 1, targetId: 1, userId: 1 }, { unique: true });

const viewSchema = new mongoose.Schema({
  ...scope, actorHash: { type: String, required: true }, day: { type: String, required: true },
  expiresAt: { type: Date, required: true }
}, options);
viewSchema.index({ courseId: 1, lessonId: 1, actorHash: 1, day: 1 }, { unique: true });
viewSchema.index({ expiresAt: 1 }, { expireAfterSeconds: 0 });

const commentSchema = new mongoose.Schema({
  ...scope,
  userId: { type: String, required: true },
  requestId: { type: String, required: true },
  author: { name: String, avatar: String, isInstructor: Boolean },
  content: { type: String, required: true, maxlength: 3000 },
  parentId: { type: mongoose.Schema.Types.ObjectId, default: null },
  replyToId: { type: mongoose.Schema.Types.ObjectId, default: null },
  replyToName: { type: String, default: '' },
  replyCount: { type: Number, default: 0, min: 0 },
  heartCount: { type: Number, default: 0, min: 0 },
  status: { type: String, enum: ['ACTIVE', 'DELETED'], default: 'ACTIVE' },
  editedAt: { type: Date, default: null }
}, options);
commentSchema.index({ courseId: 1, lessonId: 1, parentId: 1, _id: -1 });
commentSchema.index({ courseId: 1, lessonId: 1, userId: 1, requestId: 1 }, { unique: true });

export const LessonStats = mongoose.model('LessonStats', statsSchema);
export const LessonHeart = mongoose.model('LessonHeart', heartSchema);
export const LessonView = mongoose.model('LessonView', viewSchema);
export const LessonComment = mongoose.model('LessonComment', commentSchema);
