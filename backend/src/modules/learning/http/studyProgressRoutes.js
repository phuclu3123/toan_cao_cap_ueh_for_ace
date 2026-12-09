import express from 'express';
import { requireAuth } from '../../identity/index.js';
import { createRateLimit } from '../../../platform/http/rateLimit.js';
import { getStudyProgress,startStudySession,heartbeatStudySession,saveStudyExam,deleteStudyExam,dismissStudyExamReminder } from '../application/studyStreak.js';
const router=express.Router();
router.use('/study-progress',requireAuth,createRateLimit({namespace:'study-progress',windowMs:60000,max:40,keyGenerator:req=>req.authUser.id}));
const handle=work=>async(req,res)=>{
  res.set('Cache-Control','private, no-store');res.vary('Cookie');
  try {res.json({success:true,data:await work(req)});}
  catch(error){res.status(error.status || error.statusCode || 503).json({success:false,code:error.code || 'STUDY_PROGRESS_UNAVAILABLE',message:error.status && error.status<500?error.message:'Chưa đồng bộ được phiên học. Vui lòng thử lại.'});}
};
router.get('/study-progress',handle(req=>getStudyProgress(req.authUser.id)));
router.post('/study-progress/sessions',handle(req=>startStudySession(req.authUser,req.body || {})));
router.post('/study-progress/sessions/:sessionId/heartbeat',handle(req=>heartbeatStudySession(req.authUser,req.params.sessionId)));
router.post('/study-progress/exams',handle(req=>saveStudyExam(req.authUser.id,req.body || {})));
router.put('/study-progress/exams/:examId',handle(req=>saveStudyExam(req.authUser.id,req.body || {},req.params.examId)));
router.post('/study-progress/exams/:examId/reminders/dismiss',handle(req=>dismissStudyExamReminder(req.authUser.id,req.params.examId,req.body || {})));
router.delete('/study-progress/exams/:examId',handle(req=>deleteStudyExam(req.authUser.id,req.params.examId)));
export default router;
