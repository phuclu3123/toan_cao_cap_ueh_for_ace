import mongoose from 'mongoose';

// Immutable practice snapshots keep review accurate after the question bank changes.
const schema = new mongoose.Schema({
  id:{type:String,required:true}, userId:{type:String,required:true},
  examId:{type:String,required:true}, title:{type:String,required:true},
  startedAt:{type:Date,required:true}, submittedAt:{type:Date,required:true},
  durationSeconds:Number, elapsedSeconds:Number, reason:String,
  score:Number, correctCount:Number, answeredCount:Number, total:Number,
  answers:{type:mongoose.Schema.Types.Mixed,required:true}, flaggedQuestions:[String],
  snapshot:{type:mongoose.Schema.Types.Mixed,required:true},
}, {timestamps:true,collection:'practice_attempts',autoCreate:false,autoIndex:false,minimize:false});
schema.index({userId:1,id:1},{unique:true});
schema.index({userId:1,submittedAt:-1,id:-1});
schema.index({userId:1,examId:1,submittedAt:-1});
export default mongoose.model('PracticeAttempt',schema);
