import test from 'node:test';
import assert from 'node:assert/strict';
import { authoredStudyContent, mergeReviewedStudyContent } from '../scripts/lib/study-review-merge.mjs';

const topic = () => ({ id: 'chapter', title: 'Title', references: ['old source'], flashcards: ['derived'], lesson: { summary: 'Summary', sections: [{ id: 'one', title: 'One', content: 'Old theory', references: ['old section source'], workedExample: { question: 'Question', steps: ['Old wording'] } }, { id: 'two', content: 'Second' }], references: ['derived refs'], traps: ['derived traps'], workedExample: 'derived example' } });
test('Reviewed theory preserves a concurrent example edit when that field was untouched', () => {
  const base = topic(), live = topic(), next = topic();
  live.lesson.sections[0].workedExample.steps[0] = 'Edited wording';
  next.lesson.sections[0].content = 'Reviewed theory';
  const result = mergeReviewedStudyContent(base, live, next);
  assert.deepEqual(result.conflicts, []);
  assert.equal(result.content.lesson.sections[0].content, 'Reviewed theory');
  assert.equal(result.content.lesson.sections[0].workedExample.steps[0], 'Edited wording');
  assert.ok(result.preserved.some(path => path.startsWith('topic.lesson.sections[one].workedExample')));
});
test('Conflicting authored edits are reported rather than silently replaced', () => {
  const base = topic(), live = topic(), next = topic();
  live.lesson.sections[0].content = 'Concurrent theory';
  next.lesson.sections[0].content = 'Reviewed theory';
  const result = mergeReviewedStudyContent(base, live, next);
  assert.deepEqual(result.conflicts, ['topic.lesson.sections[one].content']);
  assert.equal(result.content.lesson.sections[0].content, 'Concurrent theory');
});
test('Sections merge by stable identity even if their order changes', () => {
  const base = topic(), live = topic(), next = topic();
  live.lesson.sections[0].title = 'Edited heading';
  next.lesson.sections.reverse();
  next.lesson.sections[0].content = 'Reviewed second';
  const result = mergeReviewedStudyContent(base, live, next);
  assert.equal(result.content.lesson.sections[0].id, 'two');
  assert.equal(result.content.lesson.sections[1].title, 'Edited heading');
  assert.equal(result.content.lesson.sections[0].content, 'Reviewed second');
  assert.deepEqual(result.conflicts, []);
});
test('Reviewed references are explicit and derived data is excluded from merge', () => {
  const base = topic(), live = topic(), next = topic();
  live.references = ['unreviewed addition'];
  next.references = ['reviewed pages'];
  const result = mergeReviewedStudyContent(base, live, next);
  assert.deepEqual(result.reviewedReferences, ['topic.references']);
  assert.deepEqual(result.content.references, ['reviewed pages']);
  assert.equal('flashcards' in authoredStudyContent(base), false);
  assert.deepEqual(Object.keys(authoredStudyContent(base).lesson).sort(), ['sections', 'summary']);
});
