import mongoose from 'mongoose';

// The catalog ID is the primary key; MongoDB's built-in unique _id index keeps
// concurrent increments on one counter without a separate index migration.
const schema = new mongoose.Schema({
  _id: { type: String, required: true },
  clickCount: { type: Number, default: 0, min: 0 }
}, { timestamps: true, autoCreate: false, autoIndex: false });

export default mongoose.model('CourseClick', schema);
