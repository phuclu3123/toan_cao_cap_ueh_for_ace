import test from 'node:test';
import assert from 'node:assert/strict';
import { gradingWithDefaults } from '../src/features/classroom/gradingDraft.js';

const attempt = { snapshot: { questions: [
  { id: 'mc', type: 'MC', points: .5 },
  { id: 'essay', type: 'ESSAY', rubric: [{ id: 'a', points: .5 }, { id: 'b', points: .5 }] }
] }, grading: { scores: { essay: { a: .25, b: null } }, feedback: { essay: 'Keep feedback' }, annotations: [], note: '' } };

test('teacher draft fills untouched scores with zero without mutating persisted grading', () => {
  const before = structuredClone(attempt);
  const draft = gradingWithDefaults(attempt);
  assert.deepEqual(draft.scores.essay, { a: .25, b: 0 });
  assert.equal(draft.feedback.essay, 'Keep feedback');
  assert.deepEqual(attempt, before);
  assert.deepEqual(gradingWithDefaults(attempt, draft), draft);
});

test('new grading uses zero and edited rubrics use their own criterion IDs', () => {
  assert.deepEqual(gradingWithDefaults({ ...attempt, grading: null }).scores.essay, { a: 0, b: 0 });
  const grading = { scores: { essay: { custom: '' } }, rubrics: { essay: [{ id: 'custom', points: 1 }] } };
  const draft = gradingWithDefaults(attempt, grading);
  assert.deepEqual(draft.scores.essay, { custom: 0 });
  assert.deepEqual(grading.scores.essay, { custom: '' });
});
