import express from 'express';
import { requireAuth } from '../../identity/index.js';
import { createRateLimit } from '../../../platform/http/rateLimit.js';
import { prepareClassroomStore } from '../persistence/Classroom.js';
import { listClassrooms, createClassroom, classroomDetails, updateClassroom, inviteMembers, previewInvitation, acceptInvitation, acceptEmailInvitation, decideMember, revokeInvitation, createAssessment, importK51Assessment, listInvitations } from '../application/classrooms.js';
import { getAssessment, saveAssessment, publishAssessment, startAttempt, getAttempt, saveAnswers, submitAttempt, listSubmissions, saveGrading, publishGrading, requestRegrade, releaseSolutions, gradingHistory, gradingContext } from '../application/assessments.js';
import { closeAssessment, reopenAssessment, retractAssessment, duplicateAssessment, deleteAssessment, restoreAssessment, scheduleAssessment, setReviewSettings, setAssessmentDetails } from '../application/lifecycle.js';
import { assessmentAccess } from '../application/assessments.js';
import { classAccess } from '../application/classrooms.js';
import { makeImportTemplate, importAiInstructions, parseExamImport } from '../application/importFormat.js';
import { uploadSubmissionFile, removeSubmissionFile, readSubmissionFile, MAX_FILE_BYTES } from '../application/files.js';

const router = express.Router();
const handle = fn => async (req, res, next) => { try { await fn(req, res); } catch (error) { next(error); } };
const data = (res, value, status = 200) => res.status(status).json({ success: true, data: value });
// Express middleware needs its own next argument; route wrappers never call it.
const prepare = async (_req, res, next) => {
  try { await prepareClassroomStore(); next(); }
  catch (error) { next(error); }
};
const privateHeaders = (_req, res, next) => { res.set('Cache-Control', 'private, no-store'); res.set('Referrer-Policy', 'no-referrer'); res.vary('Cookie'); next(); };
router.use(['/classrooms', '/classroom-invitations'], privateHeaders);
router.get('/classroom-invitations/:token', createRateLimit({ namespace: 'classroom-invite-preview', windowMs: 60000, max: 30 }), prepare, handle(async (req, res) => data(res, await previewInvitation(req.params.token))));
router.use(['/classrooms', '/classroom-invitations'], requireAuth, createRateLimit({ namespace: 'classroom-workspace', windowMs: 60000, max: 160, keyGenerator: req => req.authUser.id || req.authUser.uid }), prepare);
router.post('/classroom-invitations/:token/accept', handle(async (req, res) => data(res, await acceptInvitation(req.params.token, req.authUser))));
router.get('/classrooms', handle(async (req, res) => data(res, await listClassrooms(req.authUser))));
router.post('/classrooms', handle(async (req, res) => data(res, await createClassroom(req.authUser, req.body), 201)));
router.get('/classrooms/assessments/:assessmentId', handle(async (req, res) => data(res, await getAssessment(req.params.assessmentId, req.authUser))));
router.put('/classrooms/assessments/:assessmentId', handle(async (req, res) => data(res, await saveAssessment(req.params.assessmentId, req.authUser, req.body))));
router.post('/classrooms/assessments/:assessmentId/preview-import', handle(async (req, res) => { await assessmentAccess(req.params.assessmentId, req.authUser, true); data(res, parseExamImport(req.body?.text)); }));
router.post('/classrooms/assessments/:assessmentId/publish', handle(async (req, res) => data(res, await publishAssessment(req.params.assessmentId, req.authUser, req.body))));
router.post('/classrooms/assessments/:assessmentId/close', handle(async (req, res) => data(res, await closeAssessment(req.params.assessmentId, req.authUser, req.body))));
router.post('/classrooms/assessments/:assessmentId/reopen', handle(async (req, res) => data(res, await reopenAssessment(req.params.assessmentId, req.authUser, req.body))));
router.post('/classrooms/assessments/:assessmentId/schedule', handle(async (req, res) => data(res, await scheduleAssessment(req.params.assessmentId, req.authUser, req.body))));
router.post('/classrooms/assessments/:assessmentId/review-settings', handle(async (req, res) => data(res, await setReviewSettings(req.params.assessmentId, req.authUser, req.body))));
router.post('/classrooms/assessments/:assessmentId/details', handle(async (req,res)=>data(res,await setAssessmentDetails(req.params.assessmentId,req.authUser,req.body))));
router.post('/classrooms/assessments/:assessmentId/retract', handle(async (req, res) => data(res, await retractAssessment(req.params.assessmentId, req.authUser, req.body))));
router.post('/classrooms/assessments/:assessmentId/duplicate', handle(async (req, res) => data(res, await duplicateAssessment(req.params.assessmentId, req.authUser, req.body), 201)));
router.post('/classrooms/assessments/:assessmentId/delete', handle(async (req, res) => data(res, await deleteAssessment(req.params.assessmentId, req.authUser, req.body))));
router.post('/classrooms/assessments/:assessmentId/restore', handle(async (req, res) => data(res, await restoreAssessment(req.params.assessmentId, req.authUser, req.body))));
router.post('/classrooms/assessments/:assessmentId/release-solutions', handle(async (req, res) => data(res, await releaseSolutions(req.params.assessmentId, req.authUser))));
router.post('/classrooms/assessments/:assessmentId/attempts', handle(async (req, res) => data(res, await startAttempt(req.params.assessmentId, req.authUser))));
router.get('/classrooms/assessments/:assessmentId/submissions', handle(async (req, res) => data(res, await listSubmissions(req.params.assessmentId, req.authUser))));
router.get('/classrooms/attempts/:attemptId', handle(async (req, res) => data(res, await getAttempt(req.params.attemptId, req.authUser))));
router.put('/classrooms/attempts/:attemptId/answers', handle(async (req, res) => data(res, await saveAnswers(req.params.attemptId, req.authUser, req.body))));
router.post('/classrooms/attempts/:attemptId/submit', handle(async (req, res) => data(res, await submitAttempt(req.params.attemptId, req.authUser, req.body))));
router.put('/classrooms/attempts/:attemptId/grading', handle(async (req, res) => data(res, await saveGrading(req.params.attemptId, req.authUser, req.body))));
router.post('/classrooms/attempts/:attemptId/publish-grade', handle(async (req, res) => data(res, await publishGrading(req.params.attemptId, req.authUser, req.body))));
router.post('/classrooms/attempts/:attemptId/regrade', handle(async (req, res) => data(res, await requestRegrade(req.params.attemptId, req.authUser, req.body))));
router.get('/classrooms/attempts/:attemptId/history', handle(async (req, res) => data(res, await gradingHistory(req.params.attemptId, req.authUser))));
router.get('/classrooms/attempts/:attemptId/ai-context/:questionId', handle(async (req, res) => data(res, await gradingContext(req.params.attemptId, req.params.questionId, req.authUser))));
router.post('/classrooms/attempts/:attemptId/files/:questionId', createRateLimit({ namespace: 'classroom-uploads', windowMs: 60000, max: 12, keyGenerator: req => req.authUser.id || req.authUser.uid }), express.raw({ type: () => true, limit: MAX_FILE_BYTES }), handle(async (req, res) => data(res, await uploadSubmissionFile(req.params.attemptId, req.params.questionId, req.authUser, req.body, req.get('Content-Type')?.split(';')[0], req.get('X-File-Name')), 201)));
router.post('/classrooms/attempts/:attemptId/files/:fileId/remove', handle(async (req, res) => data(res, await removeSubmissionFile(req.params.attemptId, req.params.fileId, req.authUser))));
router.get('/classrooms/attempts/:attemptId/files/:fileId', handle(async (req, res) => {
  const { file, stream } = await readSubmissionFile(req.params.attemptId, req.params.fileId, req.authUser);
  res.set('Content-Type', file.mime); res.set('Content-Length', String(file.size));
  res.set('Content-Disposition', `inline; filename="submission.${file.mime === 'application/pdf' ? 'pdf' : 'image'}"; filename*=UTF-8''${encodeURIComponent(file.name).replaceAll("'", '%27')}`);
  stream.once('error', () => { if (!res.headersSent) res.status(404).end(); else res.destroy(); });
  res.once('close', () => stream.destroy()); stream.pipe(res);
}));
router.get('/classrooms/:classroomId', handle(async (req, res) => data(res, await classroomDetails(req.params.classroomId, req.authUser))));
router.get('/classrooms/:classroomId/import-template', handle(async (req, res) => { await classAccess(req.params.classroomId, req.authUser, true); data(res, { template: makeImportTemplate(), aiInstructions: importAiInstructions }); }));
router.put('/classrooms/:classroomId', handle(async (req, res) => data(res, await updateClassroom(req.params.classroomId, req.authUser, req.body))));
router.post('/classrooms/:classroomId/invitations', handle(async (req, res) => data(res, await inviteMembers(req.params.classroomId, req.authUser, req.body), 201)));
router.get('/classrooms/:classroomId/invitations', handle(async(req,res)=>data(res,await listInvitations(req.params.classroomId,req.authUser))));
router.post('/classrooms/:classroomId/accept-invitation', handle(async (req, res) => data(res, await acceptEmailInvitation(req.params.classroomId, req.authUser))));
router.post('/classrooms/:classroomId/invitations/:invitationId/revoke', handle(async (req, res) => data(res, await revokeInvitation(req.params.classroomId, req.params.invitationId, req.authUser))));
router.post('/classrooms/:classroomId/members/:memberId', handle(async (req, res) => data(res, await decideMember(req.params.classroomId, req.params.memberId, req.authUser, req.body))));
router.post('/classrooms/:classroomId/assessments', handle(async (req, res) => data(res, await createAssessment(req.params.classroomId, req.authUser, req.body), 201)));
router.post('/classrooms/:classroomId/import-k51', handle(async (req, res) => data(res, await importK51Assessment(req.params.classroomId, req.authUser), 201)));
router.use((error, req, res, next) => {
  if (!/^\/(?:classrooms|classroom-invitations)(?:\/|$)/.test(req.path)) return next(error);
  if (res.headersSent) return res.end();
  const status = error.statusCode || (error.type === 'entity.too.large' ? 413 : error.code === 11000 ? 409 : 503);
  if (status >= 500) console.error('[Classrooms]', error.code || error.name);
  res.status(status).json({ success: false, code: error.statusCode ? error.code : error.type === 'entity.too.large' ? 'SUBMISSION_FILE_TOO_LARGE' : 'CLASSROOM_UNAVAILABLE', message: error.statusCode ? error.message : status === 413 ? 'Mỗi tệp bài nộp tối đa 20 MB.' : status === 409 ? 'Dữ liệu vừa thay đổi. Vui lòng tải lại.' : 'Lớp học đang tạm gián đoạn. Dữ liệu đã lưu được giữ nguyên; vui lòng thử lại.' });
});
export default router;
