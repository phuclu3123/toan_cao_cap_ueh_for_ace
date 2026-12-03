import 'dotenv/config';
import mongoose from 'mongoose';
import { connectDB } from '../src/platform/database/db.js';
import { findRegisteredAccountByEmail, hasOwnerRole } from '../src/modules/identity/index.js';
import { listClassrooms, importK51Assessment, prepareClassroomStore } from '../src/modules/classrooms/index.js';

// Explicit, idempotent preparation of the requested exam. No account, enrollment,
// existing assessment, session or submission is changed by this script.
if (!process.argv.includes('--apply') && !process.argv.includes('--list')) {
  console.log('Planned: owner classroom + K51 Vietnamese draft; 120 minutes, 10 MC (5 points), 4 essays (5 points). Pass --apply to prepare.');
} else {
  try {
    if (!await connectDB()) throw new Error('DATABASE_REQUIRED');
    const email = process.env.ADMIN_EMAIL || process.env.ADMIN_USERNAME || '';
    const owner = email && await findRegisteredAccountByEmail(email);
    if (!owner || !hasOwnerRole(owner)) throw new Error('EXISTING_OWNER_ACCOUNT_REQUIRED');
    await prepareClassroomStore();
    const title = process.argv.includes('--class-title') ? process.argv[process.argv.indexOf('--class-title') + 1] : 'TCC_K52_1';
    const { classes } = await listClassrooms(owner);
    if (process.argv.includes('--list')) { console.log(JSON.stringify(classes.map(({ id, title, assessmentsCount }) => ({ id, title, assessmentsCount })))); }
    else {
    const classroom = classes.find(row => row.role === 'TEACHER' && row.title === title);
    if (!classroom) throw new Error('TARGET_CLASSROOM_NOT_FOUND');
    const exam = await importK51Assessment(classroom.id, owner);
    console.log(JSON.stringify({ classroomId: classroom.id, classroomTitle: classroom.title, assessmentId: exam.id, status: exam.status, durationMinutes: exam.durationMinutes, reviewPath: `/classroom/${classroom.id}/assessments/${exam.id}/edit`, classroomPath: `/classroom/${classroom.id}` }));
    }
  } catch (error) { console.error('Could not prepare K51:', error.code || error.message); process.exitCode = 1; }
  finally { await mongoose.disconnect(); }
}
