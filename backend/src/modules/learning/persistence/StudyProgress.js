import mongoose from 'mongoose';
const options={timestamps:true,autoCreate:false,autoIndex:false};
const profile=new mongoose.Schema({
  userId:{type:String,required:true},currentStreak:{type:Number,default:0},longestStreak:{type:Number,default:0},
  lastQualifiedDay:String,lastCreditedAt:Date,
  calendarVersion:{type:Number,default:0},
  milestones:[{_id:false,days:Number,day:String,earnedAt:Date}]
},options);
profile.index({userId:1},{unique:true});
const day=new mongoose.Schema({userId:{type:String,required:true},day:{type:String,required:true},seconds:{type:Number,default:0},qualified:{type:Boolean,default:false}},options);
day.index({userId:1,day:1},{unique:true});
const session=new mongoose.Schema({userId:{type:String,required:true},kind:{type:String,enum:['video','practice','document'],required:true},courseId:String,resourceId:{type:String,required:true},lastHeartbeatAt:{type:Date,required:true},expiresAt:{type:Date,required:true}},options);
session.index({expiresAt:1},{expireAfterSeconds:0});
session.index({userId:1,createdAt:-1});
export const StudyProfile=mongoose.model('StudyProfile',profile);
export const StudyDay=mongoose.model('StudyDay',day);
export const StudySession=mongoose.model('StudySession',session);
const exam=new mongoose.Schema({userId:{type:String,required:true},title:{type:String,required:true,maxlength:80},examAt:{type:Date,required:true},dismissedReminderDays:{type:[Number],default:[]}},options);
exam.index({userId:1,examAt:1});
export const StudyExam=mongoose.model('StudyExam',exam);
