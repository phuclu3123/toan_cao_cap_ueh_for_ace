import test from 'node:test';
import assert from 'node:assert/strict';
import { k51VietnameseAssessment as source } from '../src/modules/classrooms/seeds/k51-vi-120.js';
import { validateAssessment, sanitizeAnswers, scoreMultipleChoice, studentQuestions, validateGrading, gradingSummary } from '../src/modules/classrooms/application/policy.js';
import { buildGradingContext, classroomAiReadiness } from '../src/modules/classrooms/ai/gradingContext.js';
import { buildAiGradingRequest, validateAiSuggestion } from '../src/modules/classrooms/ai/contracts.js';
const attempt = () => ({ classroomId:'class-1', assessmentId:'exam-1', studentName:'Private name',email:'private@example.invalid', snapshot:structuredClone(source), answers:{},files:[{id:'file-1',questionId:'k51-essay-1',mime:'image/jpeg'}],grading:{scores:{},feedback:{},annotations:[],note:''},mcScore:0 });
const throwsCode = (work, code) => assert.throws(work, error => error.code === code);

test('K51 Vietnamese exam: 120 minutes, 10 MC + 4 essays, 5+5 points', () => {
  const exam = validateAssessment(source, true);
  assert.equal(exam.durationMinutes,120); assert.equal(exam.questions.length,14);
  assert.equal(exam.questions.filter(q=>q.type==='MC').reduce((s,q)=>s+q.points,0),5);
  assert.equal(Math.round(exam.questions.filter(q=>q.type==='ESSAY').reduce((s,q)=>s+q.points,0)*100),500);
  assert.deepEqual(exam.questions.filter(q=>q.type==='ESSAY').map(q=>q.points),[1.2,1.6,1.2,1]);
  assert.deepEqual(exam.questions.slice(0,10).map(q=>'ABCD'[q.correct]),['A','B','D','C','D','C','C','C','D','A']);
  assert.ok(exam.questions[5].prompt.includes('A^2')); assert.ok(exam.questions[13].solution.includes('(m-1)z=m-2'));
});
test('publication rejects missing keys, invalid points, bad totals and duration', () => {
  let exam=structuredClone(source);exam.durationMinutes=74;throwsCode(()=>validateAssessment(exam,true),'INVALID_DURATION');
  exam=structuredClone(source);exam.durationMinutes=121;throwsCode(()=>validateAssessment(exam,true),'INVALID_DURATION');
  exam=structuredClone(source);exam.questions[0].correct=null;throwsCode(()=>validateAssessment(exam,true),'MISSING_ANSWER_KEY');
  exam=structuredClone(source);exam.questions[0].points=.6;throwsCode(()=>validateAssessment(exam,true),'INVALID_TOTAL');
  exam=structuredClone(source);exam.questions[10].rubric[0].points=.4;throwsCode(()=>validateAssessment(exam,true),'INVALID_RUBRIC_TOTAL');
  exam=structuredClone(source);exam.questions[0].prompt='';throwsCode(()=>validateAssessment(exam,true),'INVALID_CLASSROOM_INPUT');
});
test('server computes MC; unknown IDs and values cannot change marks', () => {
  const answers=Object.fromEntries(source.questions.filter(q=>q.type==='MC').map(q=>[q.id,q.correct]));
  assert.equal(scoreMultipleChoice(source.questions,sanitizeAnswers(answers,source.questions)),5);
  assert.equal(scoreMultipleChoice(source.questions,{}),0);
  assert.equal(scoreMultipleChoice(source.questions),0);
  throwsCode(()=>sanitizeAnswers({'unknown':0},source.questions),'INVALID_ANSWERS');
  throwsCode(()=>sanitizeAnswers({'k51-mc-1':4},source.questions),'INVALID_ANSWERS');
  throwsCode(()=>sanitizeAnswers({'k51-essay-1':0},source.questions),'INVALID_ANSWERS');
});
test('student questions never reveal key/reference; published rubric can be shown independently', () => {
  for(const row of studentQuestions(source.questions,true)) { assert.equal(row.correct,undefined);assert.equal(row.solution,undefined); }
  assert.ok(studentQuestions(source.questions,true)[10].rubric);
  assert.equal(studentQuestions(source.questions)[10].rubric,undefined);
});
test('blank score differs from explicit zero; full marks equal ten', () => {
  const row=attempt(); row.mcScore=5;
  row.grading=validateGrading({},row);assert.equal(gradingSummary(row).complete,false);
  for(const q of row.snapshot.questions.filter(q=>q.type==='ESSAY')) row.grading.scores[q.id]=Object.fromEntries(q.rubric.map(r=>[r.id,0]));
  assert.equal(gradingSummary(row).complete,true);assert.equal(gradingSummary(row).totalScore,5);
  for(const q of row.snapshot.questions.filter(q=>q.type==='ESSAY')) row.grading.scores[q.id]=Object.fromEntries(q.rubric.map(r=>[r.id,r.points]));
  assert.equal(gradingSummary(row).totalScore,10);
  row.grading.scores['k51-essay-1']['gdp-model']=.4;throwsCode(()=>validateGrading(row.grading,row),'INVALID_GRADE');
});
test('annotations must reference an actual file and normalized page coordinates', () => {
  const row=attempt(), mark={id:'note-1',fileId:'file-1',page:1,type:'note',points:[[.5,.5]],text:'Xem lại mốc năm.'};
  assert.equal(validateGrading({annotations:[mark]},row).annotations.length,1);
  throwsCode(()=>validateGrading({annotations:[{...mark,fileId:'other-file'}]},row),'INVALID_ANNOTATIONS');
  throwsCode(()=>validateGrading({annotations:[{...mark,points:[[2,.5]]}]},row),'INVALID_ANNOTATIONS');
  throwsCode(()=>validateGrading({annotations:[{...mark,page:0}]},row),'INVALID_ANNOTATIONS');
});
test('AI context is scoped, contains no student identity and stays manual', () => {
  const context=buildGradingContext(attempt(),'k51-essay-1');
  assert.equal(context.classroomId,'class-1');assert.equal(context.transcription,null);assert.equal(context.suggestedScores,null);
  assert.equal(JSON.stringify(context).includes('private@example.invalid'),false);
  assert.equal(JSON.stringify(context).includes('Private name'),false);
  assert.equal(buildGradingContext(attempt(),'k51-mc-1'),null);
  assert.deepEqual([classroomAiReadiness().ocr,classroomAiReadiness().llm,classroomAiReadiness().rag],[false,false,false]);
  assert.equal(buildAiGradingRequest(context).output.requiresTeacherApproval,true);
});
test('AI cannot manufacture points, evidence, criteria or publication approval', () => {
  const context=buildGradingContext(attempt(),'k51-essay-1'), input=buildAiGradingRequest(context).output;
  let result=validateAiSuggestion(input,context);assert.equal(result.suggestedTotal,null);assert.equal(result.requiresTeacherApproval,true);
  let changed=structuredClone(input);changed.criteria[0].score=.3;throwsCode(()=>validateAiSuggestion(changed,context),'AI_EVIDENCE_REQUIRED');
  context.transcription={verified:true,pages:[{fileId:'file-1',page:1,text:'G(0)=800; G(10)=1040; G(20)=1352.'}]};
  changed=structuredClone(input);changed.criteria[0]={criterionId:'gdp-model',score:.3,explanation:'Đúng mốc năm.',evidence:[{fileId:'file-1',page:1,excerpt:'G(0)=800'}]};
  result=validateAiSuggestion({...changed,requiresTeacherApproval:false},context);assert.equal(result.requiresTeacherApproval,true);
  changed.criteria[0].evidence[0].excerpt='Invented text';throwsCode(()=>validateAiSuggestion(changed,context),'INVALID_AI_EVIDENCE');
  changed=structuredClone(input);changed.criteria[0].criterionId='another-criterion';throwsCode(()=>validateAiSuggestion(changed,context),'INVALID_AI_CRITERION');
  changed=structuredClone(input);changed.criteria[0].score=10;throwsCode(()=>validateAiSuggestion(changed,context),'INVALID_AI_SCORE');
});
