import { isDeepStrictEqual as equal } from 'node:util';

const object = value => value && typeof value === 'object' && !Array.isArray(value);
const identified = values => values.every(value => object(value) && typeof value.id === 'string');

// Derived cards and chapter summaries of section data are rebuilt by the
// existing allowlist validator. They are not independent authored edits.
export function authoredStudyContent(topic) {
  const { flashcards: _cards, lesson, ...metadata } = topic;
  const { traps: _traps, workedExample: _example, references: _references, ...authoredLesson } = lesson;
  return { ...metadata, lesson: authoredLesson };
}

export function mergeReviewedStudyContent(baseline, live, reviewed) {
  const conflicts = [], preserved = [], reviewedReferences = [];
  const merge = (before, current, next, path) => {
    if (equal(current, next)) return current;
    if (equal(current, before)) return next;
    if (equal(next, before)) { preserved.push(path); return current; }
    // This review deliberately replaces the citation list with sources whose
    // relevant pages were read. Keep that decision explicit in the report.
    if (path.endsWith('.references')) { reviewedReferences.push(path); return next; }
    if (object(before) && object(current) && object(next)) {
      return Object.fromEntries([...new Set([...Object.keys(before), ...Object.keys(current), ...Object.keys(next)])]
        .map(key => [key, merge(before[key], current[key], next[key], `${path}.${key}`)])
        .filter(([, value]) => value !== undefined));
    }
    if (Array.isArray(before) && Array.isArray(current) && Array.isArray(next)) {
      if (identified(before) && identified(current) && identified(next)) {
        const oldIds = before.map(item => item.id).sort();
        if (equal(oldIds, current.map(item => item.id).sort()) && equal(oldIds, next.map(item => item.id).sort())) {
          return next.map(item => merge(before.find(old => old.id === item.id), current.find(liveItem => liveItem.id === item.id), item, `${path}[${item.id}]`));
        }
      } else if (before.length === current.length && before.length === next.length) {
        return next.map((item, index) => merge(before[index], current[index], item, `${path}[${index}]`));
      }
    }
    conflicts.push(path);
    return current;
  };
  const content = merge(authoredStudyContent(baseline), authoredStudyContent(live), authoredStudyContent(reviewed), 'topic');
  return { content, conflicts, preserved, reviewedReferences };
}
