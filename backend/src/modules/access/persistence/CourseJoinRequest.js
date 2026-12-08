import mongoose from 'mongoose';

const schema = new mongoose.Schema({
  courseId: { type: String, required: true },
  invitationId: { type: mongoose.Schema.Types.ObjectId, required: true },
  invitationTitle: { type: String, required: true },
  userId: { type: String, required: true },
  username: { type: String, required: true },
  email: { type: String, required: true },
  name: { type: String, default: '' },
  status: { type: String, enum: ['PENDING', 'APPROVED', 'REJECTED'], default: 'PENDING' },
  decidedBy: { type: String, default: null },
  decidedAt: { type: Date, default: null }
}, { timestamps: true, autoCreate: false, autoIndex: false });
schema.index({ invitationId: 1, userId: 1 }, { unique: true });
schema.index({ courseId: 1, status: 1, createdAt: -1, _id: -1 });
export default mongoose.model('CourseJoinRequest', schema);
