import test from 'node:test';
import assert from 'node:assert/strict';
import { parseExamImport, makeImportTemplate } from '../src/modules/classrooms/application/importFormat.js';
import { k51VietnameseAssessment as source } from '../src/modules/classrooms/seeds/k51-vi-120.js';
import { assessmentAdmission, makeQuestions } from '../src/modules/classrooms/application/policy.js';

const file = () => ({ schema: 'm4a.classroom-exam.v1', title: source.title, instructions: source.instructions, durationMinutes: 120,
  questions: source.questions.map(({ type, prompt, points, solution, options, correct, rubric }) => ({ type, prompt, points, solution, ...(type === 'MC' ? { options, answer: 'ABCD'[correct] } : { rubric }) })) });
const parse = value => parseExamImport(JSON.stringify(value));
const rejects = (work, code) => assert.throws(work, error => error.code === code);

test('real K51 content imports as 14 questions, preserves keys, rubrics and 5+5 marks', () => {
  const result = parse(file()); assert.equal(result.readyToPublish,true); assert.deepEqual(result.issues,[]);
  assert.deepEqual(result.summary,{mcCount:10,essayCount:4,mcPoints:5,essayPoints:5,durationMinutes:120});
  for(const [i,q] of result.assessment.questions.entries()) {
    assert.equal(q.prompt,source.questions[i].prompt);assert.equal(q.solution,source.questions[i].solution);
    assert.equal(q.correct,source.questions[i].correct);assert.equal(q.points,source.questions[i].points);
    if(q.type==='ESSAY')assert.deepEqual(q.rubric.map(({label,points})=>({label,points})),source.questions[i].rubric.map(({label,points})=>({label,points})));
  }
});
test('blank template remains a reviewable draft and never invents answers', () => {
  const result=parse(makeImportTemplate());assert.equal(result.readyToPublish,false);assert.ok(result.issues.length>14);
  assert.ok(result.assessment.questions.slice(0,10).every(q=>q.correct===null));
});
test('BOM and one AI JSON fence are accepted; fractions render as dfrac', () => {
  const value=file();value.questions[3].options[0]='$\\frac{1}{3}$';
  const result=parseExamImport('\uFEFF```json\n'+JSON.stringify(value)+'\n```');
  assert.equal(result.assessment.questions[3].options[0],'$\\dfrac{1}{3}$');
});
test('invalid JSON, incorrect schema, ambiguous answers and non-text files are rejected', () => {
  rejects(()=>parseExamImport('{oops'),'INVALID_IMPORT_JSON');rejects(()=>parseExamImport(null),'INVALID_IMPORT_SIZE');
  rejects(()=>parse({...file(),schema:'tex'}),'INVALID_IMPORT_SCHEMA');
  const value=file();value.questions[0].answer=0;rejects(()=>parse(value),'INVALID_ANSWER_KEY');
  rejects(()=>parseExamImport('a'.repeat(1024*1024+1)),'INVALID_IMPORT_SIZE');
  value.questions[0].answer='A';value.questions[0].prompt='$\frac13$';rejects(()=>parse(value),'INVALID_LATEX_ESCAPE');
});
test('import cannot assign identity, status, schedule, scores, database IDs or privileges', () => {
  const result=parse({...file(),classroomId:'another-class',id:'victim',status:'OPEN',version:900,opensAt:'2099-01-01',solutionsReleased:true,grading:{total:10},role:'Admin'}).assessment;
  assert.equal(result.classroomId,undefined);assert.equal(result.id,undefined);assert.equal(result.status,undefined);assert.equal(result.version,undefined);assert.equal(result.solutionsReleased,undefined);assert.equal(result.grading,undefined);assert.equal(result.opensAt,null);
});
test('OCR uncertainty and missing references are visible review issues', () => {
  const value=file();value.questions[0].prompt='[CẦN KIỂM TRA ẢNH]';value.questions[0].answer=null;value.questions[10].solution='';
  const result=parse(value);assert.equal(result.readyToPublish,false);assert.ok(result.issues.some(x=>x.includes('ảnh chưa đọc rõ')));assert.ok(result.issues.some(x=>x.includes('thiếu đáp án')));assert.ok(result.issues.some(x=>x.includes('hướng dẫn chấm')));
});
test('new draft defaults also split MC/essay as five points each', () => {
  for(const count of [3,4]) { const rows=makeQuestions(count);assert.equal(rows.slice(0,10).reduce((n,q)=>n+q.points,0),5);assert.equal(rows.slice(10).reduce((n,q)=>n+q.points,0),5); }
});
test('admission identifies the actual reason and exact opening boundary', () => {
  const now=Date.parse('2026-12-03T04:00:00Z'),exam={status:'OPEN',opensAt:new Date(now+60000),closesAt:null};
  assert.equal(assessmentAdmission(exam,now).code,'SCHEDULED');assert.equal(assessmentAdmission(exam,now+60000).available,true);
  assert.equal(assessmentAdmission({...exam,status:'CLOSED'},now).code,'PAUSED');
  assert.equal(assessmentAdmission({...exam,status:'DRAFT'},now).code,'DRAFT');
  assert.equal(assessmentAdmission({...exam,deletedAt:new Date()},now).code,'DELETED');
  assert.equal(assessmentAdmission({...exam,solutionsReleased:true},now).code,'SOLUTIONS_RELEASED');
  assert.equal(assessmentAdmission({...exam,opensAt:null,closesAt:new Date(now)},now).code,'ENDED');
});
