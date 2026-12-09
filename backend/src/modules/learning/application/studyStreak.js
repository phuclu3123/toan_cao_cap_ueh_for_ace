import mongoose from 'mongoose';
import { StudyProfile,StudyDay,StudySession,StudyExam } from '../persistence/StudyProgress.js';
import { findCourseLessonContent } from '../config/courseContentCatalog.js';
import { findCourseResource } from '../config/courseResources.js';
import { getCourseAccess } from '../../access/index.js';
import { isPublishedDocumentLocation } from '../../resources/index.js';
import { practiceExamMap } from '../../../../../shared/practiceExams.mjs';

const fail=(status,code,message)=>Object.assign(new Error(message),{status,code});
const MILESTONES=[50,100,200,500,1000],REQUIRED_SECONDS=300;
const DAY=86400000,OFFSET=7*3600000;
const dayKey=ms=>new Date(ms+OFFSET).toISOString().slice(0,10);
const previousDay=day=>new Date(Date.parse(`${day}T00:00:00Z`)-DAY).toISOString().slice(0,10);
let ready=false;
export async function initializeStudyProgress() {
  ready=false;
  for(const model of [StudyProfile,StudyDay,StudySession,StudyExam]) for(const [keys,options] of model.schema.indexes()) await model.collection.createIndex(keys,{...options,maxTimeMS:10000});
  ready=true;
}
function requireStore() { if(!ready || mongoose.connection.readyState!==1) throw fail(503,'STUDY_PROGRESS_UNAVAILABLE','Chưa đồng bộ được phiên học. Vui lòng thử lại.'); }
async function transaction(work) {
  requireStore();
  for(let i=0;i<3;i++) {
    try { return await mongoose.connection.transaction(work,{readPreference:'primary',readConcern:{level:'snapshot'},writeConcern:{w:'majority'}}); }
    catch(error) { if(error.code!==11000 || i===2) throw error; }
  }
}
export async function authorizeStudyActivity(user,input) {
  const {kind,courseId,resourceId}=input;
  if(!['video','practice','document'].includes(kind) || typeof resourceId!=='string' || !resourceId || resourceId.length>1000 || (courseId!==undefined && typeof courseId!=='string')) throw fail(422,'INVALID_STUDY_ACTIVITY','Nội dung học không hợp lệ.');
  if(kind==='video') {
    const lesson=findCourseLessonContent(courseId,resourceId);
    if(!lesson || lesson.type!=='video') throw fail(404,'LESSON_NOT_FOUND','Không tìm thấy bài giảng.');
    if(!lesson.preview && !(await getCourseAccess(user,courseId)).allowed) throw fail(403,'ENROLLMENT_REQUIRED','Bạn cần quyền học để ghi nhận bài giảng này.');
  } else if(kind==='practice') {
    if(!Object.hasOwn(practiceExamMap,resourceId)) throw fail(404,'EXAM_NOT_FOUND','Không tìm thấy đề luyện.');
  } else if(courseId) {
    if(!findCourseResource(courseId,resourceId)) throw fail(404,'RESOURCE_NOT_FOUND','Không tìm thấy tài liệu.');
    if(!(await getCourseAccess(user,courseId)).allowed) throw fail(403,'ENROLLMENT_REQUIRED','Bạn cần quyền học để ghi nhận tài liệu này.');
  } else if(!await isPublishedDocumentLocation(resourceId)) throw fail(404,'RESOURCE_NOT_FOUND','Tài liệu chưa có trong thư viện.');
  return {kind,resourceId,...(courseId?{courseId}:{})};
}
export async function getStudyProgress(userId) {
  requireStore();
  const today=dayKey(Date.now());
  const since=dayKey(Date.now()-6*DAY);
  const [profile,days,exams]=await Promise.all([StudyProfile.findOne({userId}).lean(),StudyDay.find({userId,day:{$gte:since,$lte:today}}).sort({day:1}).select('day seconds qualified -_id').lean(),StudyExam.find({userId}).sort({examAt:1}).limit(10).select('title examAt dismissedReminderDays').lean()]);
  const currentStreak=[today,previousDay(today)].includes(profile?.lastQualifiedDay)?profile.currentStreak:0;
  const streakBreak=profile?.currentStreak>0 && profile.lastQualifiedDay<previousDay(today)?{days:profile.currentStreak,lastQualifiedDay:profile.lastQualifiedDay}:null;
  return {today,serverTime:new Date().toISOString(),timeZone:'Asia/Ho_Chi_Minh',calendarVersion:profile?.calendarVersion || 0,requiredSeconds:REQUIRED_SECONDS,todaySeconds:days.find(row=>row.day===today)?.seconds || 0,todayQualified:Boolean(days.find(row=>row.day===today)?.qualified),currentStreak,streakBreak,longestStreak:profile?.longestStreak || 0,milestones:MILESTONES.map(value=>({days:value,...(profile?.milestones?.find(item=>item.days===value) || {})})),days,exams:exams.map(item=>({id:String(item._id),title:item.title,examAt:item.examAt,dismissedReminderDays:item.dismissedReminderDays || []}))};
}
export async function saveStudyExam(userId,input,examId=null) {
  const title=typeof input.title==='string'?input.title.trim():'';
  const examAt=typeof input.examAt==='string'?new Date(input.examAt):new Date(NaN);
  if(!title || title.length>80 || /[\u0000-\u001f]/.test(title) || !Number.isFinite(+examAt) || +examAt<Date.now()-86400000 || +examAt>Date.now()+5*366*86400000) throw fail(422,'INVALID_EXAM_SCHEDULE','Nhập tên và ngày giờ thi hợp lệ trong 5 năm tới.');
  if(examId && !/^[a-f\d]{24}$/i.test(examId)) throw fail(422,'INVALID_EXAM_SCHEDULE','Lịch thi không hợp lệ.');
  await transaction(async session=>{
    await StudyProfile.updateOne({userId},{$inc:{calendarVersion:1},$setOnInsert:{userId}},{upsert:true,session});
    if(examId) {
      const existing=await StudyExam.findOne({_id:examId,userId}).session(session);
      if(!existing) throw fail(404,'EXAM_SCHEDULE_NOT_FOUND','Không tìm thấy lịch thi trong tài khoản này.');
      if(+existing.examAt!==+examAt) existing.dismissedReminderDays=[];
      existing.title=title;existing.examAt=examAt;
      await existing.save({session});
    } else {
      if(await StudyExam.countDocuments({userId}).session(session)>=10) throw fail(422,'EXAM_SCHEDULE_LIMIT','Bạn có thể lưu tối đa 10 kỳ thi.');
      await StudyExam.create([{userId,title,examAt}],{session});
    }
  });
  return getStudyProgress(userId);
}
export async function deleteStudyExam(userId,examId) {
  requireStore();
  if(!/^[a-f\d]{24}$/i.test(examId || '')) throw fail(422,'INVALID_EXAM_SCHEDULE','Lịch thi không hợp lệ.');
  await transaction(async session=>{
    await StudyProfile.updateOne({userId},{$inc:{calendarVersion:1},$setOnInsert:{userId}},{upsert:true,session});
    await StudyExam.deleteOne({_id:examId,userId},{session});
  });
  return getStudyProgress(userId);
}
export async function dismissStudyExamReminder(userId,examId,input) {
  requireStore();
  const days=input.days,examAt=typeof input.examAt==='string'?new Date(input.examAt):new Date(NaN);
  if(!/^[a-f\d]{24}$/i.test(examId || '') || ![30,10,5,3,1].includes(days) || !Number.isFinite(+examAt)) throw fail(422,'INVALID_EXAM_REMINDER','Mốc nhắc thi không hợp lệ.');
  const daysLeft=Math.round((Date.parse(`${dayKey(+examAt)}T00:00:00Z`)-Date.parse(`${dayKey(Date.now())}T00:00:00Z`))/DAY);
  if(daysLeft!==days || +examAt<=Date.now()) throw fail(409,'EXAM_REMINDER_CHANGED','Mốc nhắc thi đã thay đổi.');
  // Match the exact schedule too: dismissing an old popup must never dismiss
  // the same milestone of a newly rescheduled exam.
  await transaction(async session=>{
    await StudyProfile.updateOne({userId},{$inc:{calendarVersion:1},$setOnInsert:{userId}},{upsert:true,session});
    const result=await StudyExam.updateOne({_id:examId,userId,examAt},{$addToSet:{dismissedReminderDays:days}},{session});
    if(!result.matchedCount) throw fail(404,'EXAM_SCHEDULE_NOT_FOUND','Không tìm thấy lịch thi trong tài khoản này.');
  });
  return getStudyProgress(userId);
}
export async function startStudySession(user,input) {
  requireStore();
  const activity=await authorizeStudyActivity(user,input);
  const now=new Date();
  const session=await StudySession.create({...activity,userId:user.id,lastHeartbeatAt:now,expiresAt:new Date(+now+6*3600000)});
  return {sessionId:String(session._id),...await getStudyProgress(user.id)};
}
export async function heartbeatStudySession(user,sessionId) {
  requireStore();
  if(typeof sessionId!=='string' || !/^[a-f\d]{24}$/i.test(sessionId)) throw fail(422,'INVALID_STUDY_SESSION','Phiên học không hợp lệ.');
  const row=await StudySession.findOne({_id:sessionId,userId:user.id,expiresAt:{$gt:new Date()}}).lean();
  if(!row) throw fail(410,'STUDY_SESSION_EXPIRED','Phiên học đã hết hạn.');
  await authorizeStudyActivity(user,row);
  await transaction(async session=>{
    const now=Date.now();
    const activity=await StudySession.findOne({_id:sessionId,userId:user.id,expiresAt:{$gt:new Date(now)}}).session(session);
    if(!activity) throw fail(410,'STUDY_SESSION_EXPIRED','Phiên học đã hết hạn.');
    const profile=await StudyProfile.findOneAndUpdate({userId:user.id},{$setOnInsert:{userId:user.id}},{session,upsert:true,returnDocument:'after',setDefaultsOnInsert:true});
    const last=+activity.lastHeartbeatAt;
    // A sleeping tab or missed heartbeat earns no catch-up time. Account-level
    // credit prevents simultaneous tabs/devices multiplying the same seconds.
    let start=Math.max(last,+profile.lastCreditedAt || last,now-30000);
    if(now-last>45000 || now<last) start=now;
    activity.lastHeartbeatAt=new Date(now);await activity.save({session});
    if(start>=now) return;
    profile.lastCreditedAt=new Date(now);
    while(start<now) {
      const day=dayKey(start),midnight=Date.parse(`${day}T00:00:00Z`)-OFFSET+DAY;
      const end=Math.min(now,midnight),seconds=(end-start)/1000;
      const progress=await StudyDay.findOneAndUpdate({userId:user.id,day},{$inc:{seconds},$setOnInsert:{userId:user.id,day}},{session,upsert:true,returnDocument:'after',setDefaultsOnInsert:true});
      if(progress.seconds>=REQUIRED_SECONDS && !progress.qualified) {
        progress.qualified=true;await progress.save({session});
        if(!profile.lastQualifiedDay || day>profile.lastQualifiedDay) {
          profile.currentStreak=profile.lastQualifiedDay===previousDay(day)?profile.currentStreak+1:1;
          profile.lastQualifiedDay=day;profile.longestStreak=Math.max(profile.longestStreak,profile.currentStreak);
          for(const milestone of MILESTONES) if(profile.currentStreak>=milestone && !profile.milestones.some(item=>item.days===milestone)) profile.milestones.push({days:milestone,day,earnedAt:new Date(now)});
        }
      }
      start=end;
    }
    await profile.save({session});
  });
  return getStudyProgress(user.id);
}
