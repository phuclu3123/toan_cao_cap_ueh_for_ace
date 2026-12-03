import test from 'node:test';
import assert from 'node:assert/strict';
import { validateGrading, gradingSummary, multipleChoiceReview, rubricFor } from '../src/modules/classrooms/application/policy.js';
import { k51VietnameseAssessment as source } from '../src/modules/classrooms/seeds/k51-vi-120.js';
import { buildGradingContext } from '../src/modules/classrooms/ai/gradingContext.js';
import { sealInvitationToken, openInvitationToken } from '../src/modules/classrooms/application/invitationVault.js';

test('rubric edits preserve original question and require exact question maximum',()=>{
  const attempt={snapshot:structuredClone(source),files:[],mcScore:5};
  const rubric=[{id:'new-a',label:'Lập mô hình phù hợp',points:.6},{id:'new-b',label:'Kết luận đúng',points:.6}];
  const input={rubrics:{'k51-essay-1':rubric},scores:{'k51-essay-1':{'new-a':.6,'new-b':null}}};
  attempt.grading=validateGrading(input,attempt);
  assert.deepEqual(rubricFor(attempt.snapshot.questions[10],attempt.grading),rubric);assert.equal(gradingSummary(attempt).complete,false);
  assert.deepEqual(attempt.snapshot.questions,source.questions);
  assert.deepEqual(buildGradingContext(attempt,'k51-essay-1').rubric,rubric);
  assert.throws(()=>validateGrading({...input,rubrics:{'k51-essay-1':[{...rubric[0],points:.5}]}},attempt),error=>error.code==='INVALID_RUBRIC_TOTAL');
  assert.throws(()=>validateGrading({...input,scores:{'k51-essay-1':{'new-a':.7}}},attempt),error=>error.code==='INVALID_GRADE');
  assert.throws(()=>validateGrading({...input,rubrics:{unknown:rubric}},attempt),error=>error.code==='INVALID_GRADING_RUBRIC');
});
test('review contains per-question marks without manufacturing or leaking the answer key',()=>{
  const result=multipleChoiceReview(source.questions,{'k51-mc-1':0,'k51-mc-2':0});
  assert.equal(result.length,10);assert.deepEqual(result[0],{questionId:'k51-mc-1',selected:0,isCorrect:true,points:.5});
  assert.equal(result[1].isCorrect,false);assert.equal(result[2].selected,null);assert.equal(result[0].correct,undefined);
});
test('stored invitation token is encrypted, recoverable with stable key and authenticated',()=>{
  const previous=process.env.CLASSROOM_INVITE_SECRET;process.env.CLASSROOM_INVITE_SECRET='test-only-vault-key-not-for-deployment';
  try{
    const token='a'.repeat(64),first=sealInvitationToken(token),second=sealInvitationToken(token);
    assert.notEqual(first,second);assert.ok(!first.includes(token));assert.equal(openInvitationToken(first),token);
    assert.equal(openInvitationToken(first.replace(/^./,first[0]==='A'?'B':'A')),null);
    process.env.CLASSROOM_INVITE_SECRET='a-different-test-key';assert.equal(openInvitationToken(first),null);assert.equal(openInvitationToken(undefined),null);
  }finally{if(previous===undefined)delete process.env.CLASSROOM_INVITE_SECRET;else process.env.CLASSROOM_INVITE_SECRET=previous;}
});
