import { algebraDepth } from './studyDepth/algebra.js';
import { inputOutputDepth } from './studyDepth/inputOutput.js';
import { calculusDepth } from './studyDepth/calculus.js';
import { economicCalculusDepth } from './studyDepth/economicCalculus.js';
import { optimizationDepth } from './studyDepth/optimization.js';
import { differentialEquationsDepth } from './studyDepth/differentialEquations.js';
import { reviewedTopicMetadata } from './studyDepth/topicMetadata.js';

// Pedagogical review records also drive the section-by-section review report.
// Only authored content is exposed in the learning payload, never editorial notes.
export const theoryDepthReview = {
  ...algebraDepth,
  ...inputOutputDepth,
  ...calculusDepth,
  ...economicCalculusDepth,
  ...optimizationDepth,
  ...differentialEquationsDepth,
};

export function applyTheoryDepth2026(topic) {
  const patches = theoryDepthReview[topic.order];
  if (!patches) return topic;
  const sections = topic.lesson.sections.map(section => {
    const patch = patches[section.id];
    if (!patch) throw new Error(`Missing depth review: ${topic.id}/${section.id}`);
    return { ...section, content: patch.replace ? patch.content.trim() : `${section.content.trim()}\n\n${patch.content.trim()}` };
  });
  const ids = new Set(sections.map(section => section.id));
  for (const id of Object.keys(patches)) {
    if (!ids.has(id)) throw new Error(`Unknown depth review section: ${topic.id}/${id}`);
  }
  return { ...topic, ...reviewedTopicMetadata[topic.order], lesson: { ...topic.lesson, sections } };
}
