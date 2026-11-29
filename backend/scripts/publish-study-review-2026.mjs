import { readFile, writeFile, mkdir } from 'node:fs/promises';
import { resolve, relative, isAbsolute } from 'node:path';
import { fileURLToPath } from 'node:url';
import { createHash } from 'node:crypto';
import { isDeepStrictEqual as equal } from 'node:util';
import mongoose from 'mongoose';
import dotenv from 'dotenv';
import { mergeReviewedStudyContent } from './lib/study-review-merge.mjs';
import StudyTopic from '../src/modules/learning/persistence/StudyTopic.js';
import { validateStudyContent } from '../src/modules/learning/application/studyContent.js';

const root = fileURLToPath(new URL('../../', import.meta.url));
dotenv.config({ path: resolve(root, 'backend/.env'), quiet: true });
const { connectDB } = await import('../src/platform/database/db.js');
const args = process.argv.slice(2);
const apply = args.includes('--apply');
const baselineArg = args.find(value => value.startsWith('--baseline='))?.slice('--baseline='.length);
const receiptArg = args.find(value => value.startsWith('--receipt-dir='))?.slice('--receipt-dir='.length);
const digest = value => createHash('sha256').update(JSON.stringify(value)).digest('hex');
const output = resolve(root, '.local-backups');
const actor = 'system:source-review-2026-11-28';

try {
  if (!baselineArg) throw new Error('Provide --baseline=<private baseline JSON file>. Default mode is read-only.');
  const baselinePath = resolve(root, baselineArg);
  const within = relative(root, baselinePath);
  if (within.startsWith('..') || isAbsolute(within)) throw new Error('Baseline must be inside the project workspace.');
  const artifactFolder = resolve(root, receiptArg || 'artifacts/ui-study-audit-20261127');
  const receiptWithin = relative(root, artifactFolder);
  if (receiptWithin.startsWith('..') || isAbsolute(receiptWithin)) throw new Error('Receipt folder must be inside the project workspace.');
  const baseline = JSON.parse(await readFile(baselinePath, 'utf8'));
  const reviewed = JSON.parse(await readFile(resolve(root, 'backend/data/flashcard-topics.json'), 'utf8'));
  if (baseline.length !== 10 || reviewed.length !== 10) throw new Error('Expected ten chapters in both review inputs.');
  if (!await connectDB()) throw new Error('DATABASE_UNAVAILABLE');
  const documents = await StudyTopic.find({ id: { $in: reviewed.map(topic => topic.id) } }).sort({ id: 1 }).lean();
  if (documents.length !== reviewed.length) throw new Error('Missing published chapters; seed and inspect them before this review.');
  const plan = documents.map(document => {
    const before = baseline.find(topic => topic.id === document.id);
    const next = reviewed.find(topic => topic.id === document.id);
    if (!before || !next) throw new Error('Chapter IDs do not match the baseline.');
    const merged = mergeReviewedStudyContent(before, document.content, next);
    const content = validateStudyContent(merged.content, document.content);
    return { document, ...merged, content, changed: !equal(content, document.content) };
  });
  const summary = plan.map(({ document, content, changed, conflicts, preserved, reviewedReferences }) => ({
    id: document.id, version: document.version, changed, conflicts, preserved, reviewedReferences,
    beforeSha256: digest(document.content), afterSha256: digest(content),
    sections: content.lesson.sections.length, cards: content.flashcards.length, questions: content.quiz.length,
  }));
  const stamp = new Date().toISOString().replace(/[:.]/g, '-');
  await mkdir(output, { recursive: true });
  const reportName = `study-review-${apply ? 'apply' : 'dry-run'}-${stamp}.json`;
  await writeFile(resolve(output, reportName), JSON.stringify({ mode: apply ? 'apply' : 'dry-run', actor, chapters: summary }, null, 2), { flag: 'wx' });
  console.log(JSON.stringify({ mode: apply ? 'apply' : 'dry-run', reportName, chapters: summary }, null, 2));
  if (plan.some(item => item.conflicts.length)) throw new Error('Unresolved concurrent edits; no chapter was changed.');
  if (!apply) console.log('Dry run completed; no database writes.');
  else {
    const backupName = `study-mongo-at-publication-${stamp}.json`;
    await writeFile(resolve(output, backupName), JSON.stringify({ database: mongoose.connection.name, capturedAt: new Date(), documents }, null, 2), { flag: 'wx' });
    await mongoose.connection.transaction(async session => {
      for (const { document, content, changed } of plan) {
        if (!changed) continue;
        const result = await StudyTopic.updateOne({ id: document.id, version: document.version }, {
          $set: { content, updatedBy: actor }, $inc: { version: 1 },
          $push: { revisions: { $each: [{ version: document.version, content: document.content, updatedAt: document.updatedAt, updatedBy: document.updatedBy }], $slice: -5 } },
        }, { session });
        if (result.matchedCount !== 1) throw new Error('A chapter changed during publication; the transaction was rolled back.');
      }
    });
    const after = await StudyTopic.find({ id: { $in: documents.map(document => document.id) } }).lean();
    for (const item of plan) {
      const saved = after.find(document => document.id === item.document.id);
      if (!saved || !equal(saved.content, item.content) || saved.version !== item.document.version + Number(item.changed)) throw new Error('Post-publication verification failed; inspect the retained backup.');
    }
    await mkdir(artifactFolder, { recursive: true });
    await writeFile(resolve(artifactFolder, 'study-publication-receipt.json'), JSON.stringify({
      verifiedAt: new Date(), actor, backupName, published: plan.filter(item => item.changed).length,
      chapters: after.map(document => ({ id: document.id, version: document.version, contentSha256: digest(document.content), sections: document.content.lesson.sections.length, cards: document.content.flashcards.length, questions: document.content.quiz.length })),
      preserved: summary.flatMap(item => item.preserved.map(path => ({ id: item.id, path }))),
    }, null, 2));
    console.log(JSON.stringify({ published: plan.filter(item => item.changed).length, verified: true, backupName }));
  }
} catch (error) {
  // Provider errors can embed connection details. Print only known local error
  // messages; logs must never expose the connection string or credentials.
  console.error(error.name?.startsWith('Mongo') ? error.name : error.message);
  process.exitCode = 1;
} finally { await mongoose.disconnect(); }
