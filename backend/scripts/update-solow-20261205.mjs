// Explicit publication of the four Solow sections only. Preserve all other
// sections and unrelated quiz questions; retain a versioned snapshot.
import { mkdir, writeFile } from 'node:fs/promises';
import { isDeepStrictEqual } from 'node:util';
import dotenv from 'dotenv';
import mongoose from 'mongoose';
import StudyTopic from '../src/modules/learning/persistence/StudyTopic.js';
import { saveStudyContent } from '../src/modules/learning/application/studyContent.js';
import { applySolowUpdate, solowSections, solowQuizUpdates } from '../../shared/studySolow.mjs';
import { normalizeStudyMath } from '../../shared/studyMath.mjs';

dotenv.config({ path: new URL('../.env', import.meta.url), quiet: true });
const { connectDB } = await import('../src/platform/database/db.js');
try {
  if (!await connectDB()) throw new Error('DATABASE_UNAVAILABLE');
  const previous = await StudyTopic.findOne({ id: 'chuyen-de-10' }).lean();
  if (!previous) throw new Error('Missing published chapter chuyen-de-10');
  const topic = normalizeStudyMath(applySolowUpdate(previous.content));
  const ids = new Set(solowSections.map(section => section.id));
  const quizIds = new Set(Object.keys(solowQuizUpdates));
  const unaffected = content => content.lesson.sections.filter(section => !ids.has(section.id));
  const unaffectedQuiz = content => content.quiz.filter(question => !quizIds.has(question.id));
  if (!isDeepStrictEqual(unaffected(previous.content), unaffected(topic))) throw new Error('Unrelated sections changed');
  if (!isDeepStrictEqual(unaffectedQuiz(previous.content), unaffectedQuiz(topic)) || !isDeepStrictEqual(previous.content.quiz.map(question => question.id), topic.quiz.map(question => question.id))) throw new Error('Unrelated quiz questions changed');
  const changed = !isDeepStrictEqual(previous.content.lesson.sections, topic.lesson.sections) || !isDeepStrictEqual(previous.content.quiz, topic.quiz);
  console.log(JSON.stringify({ chapter: previous.id, version: previous.version, changed,
    sections: solowSections.map(section => section.id), quiz: [...quizIds], otherSectionsPreserved: true, unrelatedQuizPreserved: true }));
  if (process.argv.includes('--apply') && changed) {
    const directory = new URL('../../.local-backups/', import.meta.url);
    await mkdir(directory, { recursive: true });
    const stamp = new Date().toISOString().replace(/[:.]/g, '-');
    await writeFile(new URL(`solow-before-${stamp}.json`, directory), JSON.stringify(previous, null, 2), { flag: 'wx' });
    const saved = await saveStudyContent(previous.id, previous.version, topic, 'system:solow-source-update-2026-12-05');
    if (!isDeepStrictEqual(unaffected(previous.content), unaffected(saved.topic)) || !isDeepStrictEqual(unaffectedQuiz(previous.content), unaffectedQuiz(saved.topic))) throw new Error('Publication mismatch; inspect retained backup');
    console.log(JSON.stringify({ published: true, version: saved.version }));
  }
} catch (error) {
  console.error(error.name?.startsWith('Mongo') ? error.name : error.message);
  process.exitCode = 1;
} finally { await mongoose.disconnect(); }
