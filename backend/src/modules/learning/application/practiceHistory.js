import mongoose from 'mongoose';
import PracticeAttempt from '../persistence/PracticeAttempt.js';
import { practiceExamMap } from '../../../../../shared/practiceExams.mjs';
import { practiceExamRevision } from '../../../../../shared/practiceExamRevision.mjs';

const fail=(status,message)=>Object.assign(new Error(message),{status});
let ready;
export async function preparePracticeHistory() {
  if(mongoose.connection.readyState!==1) throw fail(503,'Lịch sử đang tạm gián đoạn. Bài làm vẫn được giữ trên thiết bị.');
  if(!ready) ready=(async()=>{
    await PracticeAttempt.createCollection();
    await PracticeAttempt.createIndexes();
  })().catch(error=>{ready=undefined;throw error;});
  await ready;
}
export const publicAttempt=(row,{detail=false}={})=>({
  id:row.id,examId:row.examId,title:row.title,startedAt:row.startedAt,submittedAt:row.submittedAt,
  durationSeconds:row.durationSeconds,elapsedSeconds:row.elapsedSeconds,reason:row.reason,
  score:row.score,correctCount:row.correctCount,answeredCount:row.answeredCount,total:row.total,
  ...(detail?{answers:row.answers,flaggedQuestions:row.flaggedQuestions,snapshot:row.snapshot}:{}),
});
export async function savePracticeAttempt(userId,body) {
  if(!body || typeof body.id!=='string' || !/^[a-f0-9-]{36}$/i.test(body.id)) throw fail(400,'Mã lượt làm không hợp lệ.');
  const exam=Object.hasOwn(practiceExamMap,String(body.examId))?practiceExamMap[body.examId]:null;
  if(!exam) throw fail(400,'Không tìm thấy bộ đề.');
  const existing=await PracticeAttempt.findOne({userId,id:body.id}).lean();
  if(existing) return existing;
  if(body.revision!==practiceExamRevision(exam)) throw fail(409,'Bộ đề đã được cập nhật. Lượt này được giữ trên thiết bị theo đúng đề lúc bạn làm.');
  if(!body.answers || typeof body.answers!=='object' || Array.isArray(body.answers)) throw fail(400,'Đáp án không hợp lệ.');
  const questionMap=new Map(exam.questions.map(q=>[q.id,q]));
  for(const [id,value] of Object.entries(body.answers)) {
    if(!questionMap.get(id)?.options.some(option=>option.id===value)) throw fail(400,'Đáp án không thuộc bộ đề.');
  }
  if(!Array.isArray(body.flaggedQuestions) || body.flaggedQuestions.length>exam.questions.length || body.flaggedQuestions.some(id=>!questionMap.has(id))) throw fail(400,'Danh sách đánh dấu không hợp lệ.');
  const durationSeconds=(exam.durationMinutes||30)*60;
  if(!Number.isInteger(body.elapsedSeconds) || body.elapsedSeconds<0 || body.elapsedSeconds>durationSeconds) throw fail(400,'Thời gian làm bài không hợp lệ.');
  if(!['manual','time','exit'].includes(body.reason)) throw fail(400,'Trạng thái nộp bài không hợp lệ.');
  const now=Date.now(), submittedAt=new Date(body.submittedAt), startedAt=new Date(body.startedAt);
  if(!Number.isFinite(+submittedAt) || !Number.isFinite(+startedAt) || +startedAt>+submittedAt || +submittedAt>now+300000) throw fail(400,'Thời điểm làm bài không hợp lệ.');
  // The client sends choices only. Grades, titles and snapshots come from the bank.
  const answers=Object.fromEntries(Object.entries(body.answers));
  const correctCount=exam.questions.filter(q=>answers[q.id]===q.correct).length;
  const total=exam.questions.length;
  const value={id:body.id,userId,examId:exam.id,title:exam.title,startedAt,submittedAt,
    durationSeconds,elapsedSeconds:body.elapsedSeconds,reason:body.reason,answers,
    flaggedQuestions:[...new Set(body.flaggedQuestions)],correctCount,total,
    answeredCount:Object.keys(answers).length,score:Math.round(correctCount/total*100),snapshot:exam};
  try {
    return await PracticeAttempt.findOneAndUpdate({userId,id:body.id},{$setOnInsert:value},{upsert:true,returnDocument:'after',setDefaultsOnInsert:true}).lean();
  } catch(error) {
    if(error.code===11000) return PracticeAttempt.findOne({userId,id:body.id}).lean();
    throw error;
  }
}
