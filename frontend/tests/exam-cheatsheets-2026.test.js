import test from 'node:test';
import assert from 'node:assert/strict';
import { reviewedStudyTopics as studyTopics } from '../src/data/studyCurriculum.js';
import { examCheatsheets } from '../src/data/examCheatsheets2026.js';
import { normalizeStudyMathText } from '../../shared/studyMath.mjs';

const near = (a, b) => assert.ok(Math.abs(a-b) < 1e-6 * Math.max(1, Math.abs(a), Math.abs(b)), `${a} != ${b}`);
const derivative = (f, x) => (f(x+1e-5)-f(x-1e-5))/2e-5;
const get = (order,id) => studyTopics.find(t=>t.order===order).lesson.sections.find(s=>s.id===id);

test('All 91 sections in the reviewed pass retain exam sheets before the Solow lecture revision', () => {
  let count=0;
  for (const topic of [...studyTopics].reverse()) {
    const sheets=examCheatsheets[topic.order];
    assert.deepEqual(Object.keys(sheets).sort(),topic.lesson.sections.map(s=>s.id).sort());
    for(const s of topic.lesson.sections) {
      assert.equal(sheets[s.id].length,4);
      assert.equal(s.definition,normalizeStudyMathText(sheets[s.id][1].trim()));
      assert.ok(s.recognition.startsWith(normalizeStudyMathText(sheets[s.id][0].trim())));
      for(const heading of ['Cách xử lý','Kiểm tra trước khi kết luận']) assert.ok(s.content.includes(`### ${heading}`));
      assert.match(s.content,/1\. /);
      assert.ok(s.explanation.length>200,`${topic.id}/${s.id} retains the reviewed concepts`);
      assert.ok(s.content.length<4500,`${topic.id}/${s.id} remains scannable`);
      assert.notEqual(s.explanation,s.content);
      assert.ok(s.references.some(r=>/PNTA|LXT/.test(r)),`${topic.id}/${s.id} has an identified slide reference`);
      assert.ok(topic.flashcards.some(c=>c.sectionId===s.id));
      count++;
    }
  }
  assert.equal(count,91);
  assert.equal(studyTopics.flatMap(t=>t.flashcards).length,287);
  assert.equal(studyTopics.flatMap(t=>t.quiz).length,65);
});

test('Chapter 10 distinguishes model variables, rate constants and nonlinear transformations', () => {
  const body=(id)=>JSON.stringify(get(10,id));
  assert.match(body('ode-model'),/Chọn đúng mô hình/);
  assert.match(body('logistic'),/r=KM/);
  assert.match(body('bounded-growth'),/không có thừa số/);
  assert.match(body('exchange-adjustment'),/logarit tỷ giá/);
  assert.match(body('solow-initial-value'),/số mũ vốn/);
  assert.match(body('solow-initial-value'),/k_0>0/);
  for(const exponent of [0.5,2/3,0.3]) {
    const sA=0.4,c=0.3,k0=1.8,t0=2;
    const capital=t=>(sA/c+(k0**(1-exponent)-sA/c)*Math.exp(-(1-exponent)*c*(t-t0)))**(1/(1-exponent));
    near(capital(t0),k0);
    for(const t of [2,5,14]) near(derivative(capital,t),sA*capital(t)**exponent-c*capital(t));
    const noDilution=t=>(k0**(1-exponent)+(1-exponent)*sA*(t-t0))**(1/(1-exponent));
    near(noDilution(t0),k0);
    for(const t of [2,5,14]) near(derivative(noDilution,t),sA*noDilution(t)**exponent);
  }
  const M=300,N0=12,r=0.4,b=M/N0-1;
  const logistic=t=>M/(1+b*Math.exp(-r*t));
  const bounded=t=>M+(N0-M)*Math.exp(-r*t);
  const exponential=t=>N0*Math.exp(r*t);
  for(const t of [0,2,8]) {
    near(derivative(logistic,t),r*logistic(t)*(1-logistic(t)/M));
    near(derivative(bounded,t),r*(M-bounded(t)));
    near(derivative(exponential,t),r*exponential(t));
  }
  for(const U of [0,0.2,0.5]) {
    const gamma=0.7,pi=0.2,a=1,E0=0.4;
    const E=t=>(U-pi)/gamma+(E0-(U-pi)/gamma)*Math.exp(-gamma*t);
    const s=t=>a+pi*t+E(t);
    for(const t of [0,3,9]) near(derivative(s,t),-gamma*E(t)+U);
    near(E(0),E0);
  }
});

test('Local, constrained and global extrema have separate decision rules', () => {
  assert.match(get(8,'section-1').definition,/điểm nội bộ|nội bộ/);
  assert.match(get(8,'section-2').definition,/D=0/);
  assert.match(get(8,'section-3').content,/biên/);
  assert.match(get(9,'section-2').content,/địa phương/);
  assert.match(get(9,'section-2').definition,/nabla g/);
});
