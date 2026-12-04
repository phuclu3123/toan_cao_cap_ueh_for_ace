import mongoose from 'mongoose';

const schema = new mongoose.Schema({
  title: { type: String, required: true, maxlength: 100 },
  tokenHash: { type: String, required: true, unique: true, select: false },
  tokenCipher: { type: String, required: true, select: false },
  status: { type: String, enum: ['ACTIVE', 'DISABLED'], default: 'ACTIVE' },
  expiresAt: { type: Date, required: true },
  accessDays: { type: Number, default: null, min: 1, max: 3650 },
  createdBy: { type: String, required: true },
  revision: { type: Number, default: 1 },
}, { timestamps: true, autoCreate: false, autoIndex: false });
schema.index({ createdAt: -1, _id: -1 });
export default mongoose.model('FlashcardInvitation', schema);
