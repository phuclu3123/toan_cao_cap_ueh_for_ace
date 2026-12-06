import test from 'node:test';
import assert from 'node:assert/strict';
import { studyTopics, reviewedStudyTopics } from '../src/data/studyCurriculum.js';
import { solowSections, solowQuizUpdates } from '../../shared/studySolow.mjs';
import { normalizeStudyMath } from '../../shared/studyMath.mjs';

const current = studyTopics.find(topic => topic.order === 10);
const original = reviewedStudyTopics.find(topic => topic.order === 10);
const near = (a,b) => assert.ok(Math.abs(a-b) < 1e-6*Math.max(1,Math.abs(a),Math.abs(b)));

test('current lecture revision has 93 sections, 293 cards and 65 questions with valid links', () => {
  assert.equal(studyTopics.flatMap(topic => topic.lesson.sections).length,93);
  assert.equal(studyTopics.flatMap(topic => topic.flashcards).length,293);
  assert.equal(studyTopics.flatMap(topic => topic.quiz).length,65);
  for (const topic of studyTopics) {
    const ids = new Set(topic.lesson.sections.map(section => section.id));
    assert.equal(ids.size,topic.lesson.sections.length);
    for (const card of topic.flashcards) assert.ok(ids.has(card.sectionId),card.id);
    for (const section of topic.lesson.sections) {
      assert.ok(section.references.length);
      assert.ok(section.recognition && section.definition && section.content && section.recall.front && section.recall.back);
      const card=topic.flashcards.find(card => card.sectionId===section.id && card.id.endsWith('-application'));
      assert.ok(card,section.id); assert.ok(card.back.includes(section.definition));
    }
  }
});

test('Solow replacement exactly preserves the authored updated lecture and every unaffected section', () => {
  const ids = new Set(solowSections.map(section => section.id));
  for (const authored of solowSections) assert.deepEqual(current.lesson.sections.find(section=>section.id===authored.id),normalizeStudyMath(authored));
  for (const section of original.lesson.sections.filter(section=>!ids.has(section.id))) assert.deepEqual(current.lesson.sections.find(item=>item.id===section.id),section);
  for (const topic of studyTopics.filter(topic=>topic.order!==10)) assert.deepEqual(topic.lesson.sections,reviewedStudyTopics.find(item=>item.id===topic.id).lesson.sections);
});

test('Solow quiz revision retains saved question IDs and correct-option positions', () => {
  assert.deepEqual(current.quiz.map(question=>question.id),original.quiz.map(question=>question.id));
  for (const [id,patch] of Object.entries(solowQuizUpdates)) {
    const question=current.quiz.find(question=>question.id===id);
    assert.equal(question.correctIndex,original.quiz.find(question=>question.id===id).correctIndex);
    assert.equal(question.correctIndex,patch.correctIndex);
    assert.equal(question.question,normalizeStudyMath(patch).question);
  }
});

test('updated technology example satisfies its ODE, initial value and limiting capital', () => {
  const capital=t=>(2-Math.exp(-0.1*t))**3;
  near(capital(0),1);near(capital(1000),8);
  for (const t of [0,1,10,50]) {
    const h=1e-5, slope=(capital(t+h)-capital(t-h))/(2*h);
    near(slope,0.6*capital(t)**(2/3)-0.3*capital(t));
    assert.ok(Math.exp(0.15*(t+1))*capital(t+1)>Math.exp(0.15*t)*capital(t));
  }
});
