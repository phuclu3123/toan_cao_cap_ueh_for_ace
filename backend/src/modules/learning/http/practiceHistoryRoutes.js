import express from 'express';
import { requireAuth } from '../../identity/index.js';
import { createRateLimit } from '../../../platform/http/rateLimit.js';
import PracticeAttempt from '../persistence/PracticeAttempt.js';
import { preparePracticeHistory, publicAttempt, savePracticeAttempt } from '../application/practiceHistory.js';

const router=express.Router();
const handle=fn=>async(req,res,next)=>{try{await fn(req,res);}catch(error){next(error);}};
router.use('/practice-attempts',requireAuth,createRateLimit({namespace:'practice-history',windowMs:60000,max:120,keyGenerator:req=>req.authUser.id}),
  async(_req,_res,next)=>{try{await preparePracticeHistory();next();}catch(error){next(error);}});
router.get('/practice-attempts',handle(async(req,res)=>{
  const page=Math.max(1,Math.min(10000,parseInt(req.query.page,10)||1));
  const limit=Math.max(1,Math.min(50,parseInt(req.query.limit,10)||20));
  const filter={userId:req.authUser.id};
  if(req.query.examId) filter.examId=String(req.query.examId).slice(0,100);
  const rows=await PracticeAttempt.find(filter).select('-snapshot -answers -flaggedQuestions').sort({submittedAt:-1,id:-1}).skip((page-1)*limit).limit(limit+1).lean();
  res.json({success:true,items:rows.slice(0,limit).map(row=>publicAttempt(row)),page,hasMore:rows.length>limit});
}));
router.get('/practice-attempts/:id',handle(async(req,res)=>{
  const row=await PracticeAttempt.findOne({userId:req.authUser.id,id:req.params.id}).lean();
  if(!row) return res.status(404).json({success:false,message:'Không tìm thấy lượt làm trong tài khoản này.'});
  res.json({success:true,attempt:publicAttempt(row,{detail:true})});
}));
router.post('/practice-attempts',handle(async(req,res)=>{
  // A queued upload must never move to a different account after a tab signs in.
  if(req.body.ownerId!==req.authUser.id) return res.status(409).json({success:false,code:'ACCOUNT_CHANGED',message:'Tài khoản đã thay đổi. Lượt làm được giữ cho tài khoản bắt đầu nộp bài.'});
  const row=await savePracticeAttempt(req.authUser.id,req.body);
  res.status(201).json({success:true,attempt:publicAttempt(row,{detail:true})});
}));
export default router;
