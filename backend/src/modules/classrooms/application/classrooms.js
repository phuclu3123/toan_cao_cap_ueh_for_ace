import crypto from 'node:crypto';
import mongoose from 'mongoose';
import { sealInvitationToken, openInvitationToken } from './invitationVault.js';
import { Classroom, ClassroomMember, ClassroomInvitation, ClassroomAssessment, ClassroomAttempt, ClassroomAudit } from '../persistence/Classroom.js';
import { hasOwnerRole, findRegisteredAccountByEmail } from '../../identity/index.js';
import { getCourseOffering } from '../../learning/index.js';
import { classroomAiReadiness } from '../ai/gradingContext.js';
import { fail, text, identity, emailOf, token, hashToken, makeQuestions, validateAssessment, assessmentAdmission } from './policy.js';
import { K51_TEMPLATE_KEY, k51VietnameseAssessment } from '../seeds/k51-vi-120.js';

export const recordAudit = (user, action, details) => ClassroomAudit.create({ actorId: identity(user), action, ...details });
export async function classAccess(classroomId, user, teacherOnly = false) {
  const classroom = await Classroom.findOne({ id: classroomId }).lean();
  if (!classroom) throw fail(404, 'CLASSROOM_NOT_FOUND', 'Không tìm thấy lớp học này.');
  const teacher = classroom.ownerId === identity(user) && hasOwnerRole(user);
  if (teacher) return { classroom, teacher: true, member: null };
  if (teacherOnly) throw fail(403, 'CLASSROOM_TEACHER_REQUIRED', 'Chỉ người phụ trách lớp được thực hiện thao tác này.');
  const member = await ClassroomMember.findOne({ classroomId, userId: identity(user) }).lean();
  if (member?.status !== 'ACTIVE' || classroom.status !== 'ACTIVE') throw fail(403, member?.status === 'PENDING' ? 'CLASSROOM_PENDING' : 'CLASSROOM_ACCESS_REVOKED', member?.status === 'PENDING' ? 'Yêu cầu tham gia đang chờ giáo viên duyệt.' : 'Bạn chưa có quyền vào lớp hoặc quyền đã được thu hồi.');
  return { classroom, teacher: false, member };
}

export async function listClassrooms(user) {
  const userId = identity(user), email = emailOf(user);
  const memberships = await ClassroomMember.find({ userId, status: { $in: ['ACTIVE', 'PENDING'] } }).lean();
  const invitations = await ClassroomInvitation.find({ email, status: 'ACTIVE', expiresAt: { $gt: new Date() } }).select('classroomId email expiresAt').lean();
  const revoked = await ClassroomMember.find({ userId, status: 'REVOKED' }).distinct('classroomId');
  const rows = await Classroom.find({ status: 'ACTIVE', $or: [{ ownerId: userId }, { id: { $in: [...memberships.map(row => row.classroomId), ...invitations.map(row => row.classroomId).filter(id => !revoked.includes(id))] } }] }).sort({ createdAt: -1 }).limit(100).lean();
  const classes = await Promise.all(rows.map(async row => {
    const role = row.ownerId === userId && hasOwnerRole(user) ? 'TEACHER' : memberships.find(member => member.classroomId === row.id)?.status || 'INVITED';
    const [membersCount, assessmentsCount] = await Promise.all([
      ClassroomMember.countDocuments({ classroomId: row.id, status: 'ACTIVE' }),
      ClassroomAssessment.countDocuments({ classroomId: row.id, deletedAt: null, ...(role === 'TEACHER' ? {} : { status: { $ne: 'DRAFT' } }) })
    ]);
    return { ...row, role, membersCount, assessmentsCount };
  }));
  return { classes, canCreate: hasOwnerRole(user) };
}

export async function createClassroom(user, input) {
  if (!hasOwnerRole(user)) throw fail(403, 'CLASSROOM_TEACHER_REQUIRED', 'Chỉ quản trị viên chính được tạo lớp riêng.');
  const linkedCourseId = input.linkedCourseId || null;
  if (linkedCourseId && !getCourseOffering(linkedCourseId)) throw fail(422, 'UNKNOWN_COURSE', 'Khóa học được liên kết không tồn tại.');
  const row = await Classroom.create({ ownerId: identity(user), title: text(input.title, 140, true), description: text(input.description || '', 2000), linkedCourseId });
  await recordAudit(user, 'CREATE_CLASSROOM', { classroomId: row.id });
  return row.toObject();
}

export async function classroomDetails(classroomId, user) {
  const { classroom, teacher } = await classAccess(classroomId, user);
  const assessments = await ClassroomAssessment.find({ classroomId, ...(teacher ? {} : { status: { $ne: 'DRAFT' }, deletedAt: null }) }).select('-questions.solution -questions.correct -questions.rubric').sort({ createdAt: -1 }).lean();
  const storedAttempts = await ClassroomAttempt.find({ classroomId, ...(teacher ? {} : { userId: identity(user) }) }).select('id assessmentId userId status startedAt deadlineAt gradeState publishedGradeVersion mcScore').lean();
  const attempts = storedAttempts.map(row => ({ ...row, gradeState: !teacher && row.publishedGradeVersion != null ? 'PUBLISHED' : row.gradeState }));
  const mapped = assessments.map(({ questions, ...assessment }) => ({ ...assessment, admission: assessmentAdmission(assessment), mcCount: questions.filter(row => row.type === 'MC').length, essayCount: questions.filter(row => row.type === 'ESSAY').length, attempts: attempts.filter(row => row.assessmentId === assessment.id) }));
  // Class membership is never inferred from eLearning purchases or free access.
  const [members, invitations] = teacher ? await Promise.all([
    ClassroomMember.find({ classroomId }).sort({ status: 1, name: 1 }).lean(),
    ClassroomInvitation.find({ classroomId }).sort({ createdAt: -1 }).limit(100).lean()
  ]) : [[], []];
  return { classroom, teacher, assessments: mapped.filter(row => !row.deletedAt), deletedAssessments: teacher ? mapped.filter(row => row.deletedAt) : [], members, invitations, ai: classroomAiReadiness() };
}

export async function updateClassroom(classroomId, user, input) {
  await classAccess(classroomId, user, true);
  const linkedCourseId = input.linkedCourseId || null, values = {};
  if (linkedCourseId && !getCourseOffering(linkedCourseId)) throw fail(422, 'UNKNOWN_COURSE', 'Khóa học được liên kết không tồn tại.');
  if(Object.hasOwn(input,'title'))values.title=text(input.title,140,true);
  if(Object.hasOwn(input,'description'))values.description=text(input.description || '',2000);
  if(Object.hasOwn(input,'linkedCourseId'))values.linkedCourseId=linkedCourseId;
  if(!Object.keys(values).length)throw fail(422,'INVALID_CLASSROOM_INPUT','Chọn thông tin cần sửa.');
  const row = await Classroom.findOneAndUpdate({ id: classroomId, ownerId: identity(user) }, { $set: values }, { returnDocument: 'after', runValidators: true }).lean();
  await recordAudit(user, 'UPDATE_CLASSROOM', { classroomId });
  return row;
}

export async function inviteMembers(classroomId, user, input) {
  await classAccess(classroomId, user, true);
  const kind = input.kind === 'LINK' ? 'LINK' : 'EMAIL';
  const days = input.days === undefined ? 7 : Number(input.days);
  if (!Number.isInteger(days) || days < 1 || days > 30) throw fail(422, 'INVALID_INVITE_EXPIRY', 'Link mời có hiệu lực từ 1 đến 30 ngày.');
  if(kind==='LINK') {
    const result=await mongoose.connection.transaction(async session=>{
      await Classroom.updateOne({id:classroomId},{$inc:{invitationVersion:1}},{session});
      const existing=await ClassroomInvitation.findOne({classroomId,kind:'LINK',status:'ACTIVE',expiresAt:{$gt:new Date()}}).select('+tokenCiphertext').sort({createdAt:-1}).session(session).lean();
      if(existing && input.rotate!==true)return {invitations:[invitationView(existing)],reused:true};
      await ClassroomInvitation.updateMany({classroomId,kind:'LINK',status:'ACTIVE'},{$set:{status:'REVOKED'}},{session});
      const secret=token();
      const [row]=await ClassroomInvitation.create([{classroomId,kind:'LINK',email:null,tokenHash:hashToken(secret),tokenCiphertext:sealInvitationToken(secret),expiresAt:new Date(Date.now()+days*86400000),createdBy:identity(user)}],{session});
      return {invitations:[{id:row.id,email:null,token:secret,kind:'LINK',status:'ACTIVE',expiresAt:row.expiresAt}],reused:false};
    });
    if(!result.reused)await recordAudit(user,'CREATE_INVITATIONS',{classroomId,details:{kind,days,rotated:input.rotate===true}});
    return result;
  }
  let emails = [null];
  if (kind === 'EMAIL') {
    if (!Array.isArray(input.emails) || !input.emails.length || input.emails.length > 50) throw fail(422, 'INVALID_INVITATION', 'Nhập từ 1 đến 50 email mỗi lần.');
    emails = [...new Set(input.emails.map(email => text(email, 254, true).toLowerCase()))];
    if (emails.some(email => !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email))) throw fail(422, 'INVALID_EMAIL', 'Có địa chỉ email chưa đúng định dạng.');
  }
  const invitations = [];
  for (const email of emails) {
    const secret = token(), tokenCiphertext = sealInvitationToken(secret);
    // Validate encryption before replacing an email-scoped invitation.
    await ClassroomInvitation.updateMany({ classroomId, kind, email, status: 'ACTIVE' }, { $set: { status: 'REVOKED' } });
    const row = await ClassroomInvitation.create({ classroomId, email, kind, tokenHash: hashToken(secret), tokenCiphertext, expiresAt: new Date(Date.now() + days * 86400000), createdBy: identity(user) });
    if (email) {
      const registered = await findRegisteredAccountByEmail(email);
      if (registered) {
        const userId = String(registered.id || registered.uid || registered._id);
        // Never restore a removed student merely by creating another invitation.
        await ClassroomMember.updateOne({ classroomId, userId }, { $setOnInsert: { id: crypto.randomUUID(), classroomId, userId, email, name: registered.name || email, status: 'ACTIVE', joinedAt: new Date(), decidedBy: identity(user) } }, { upsert: true, runValidators: true });
      }
    }
    invitations.push({ id: row.id, email, token: secret, kind, expiresAt: row.expiresAt });
  }
  await recordAudit(user, 'CREATE_INVITATIONS', { classroomId, details: { kind, count: invitations.length } });
  return { invitations };
}

function invitationView(row) {
  const active=row.status==='ACTIVE' && new Date(row.expiresAt)>new Date();
  const recovered=active?openInvitationToken(row.tokenCiphertext):null;
  return {id:row.id,email:row.email,kind:row.kind,status:row.status,expiresAt:row.expiresAt,createdAt:row.createdAt,token:recovered,legacy:active&&!recovered};
}
export async function listInvitations(classroomId,user) {
  await classAccess(classroomId,user,true);
  const [rows, shared]=await Promise.all([
    ClassroomInvitation.find({classroomId}).select('+tokenCiphertext').sort({createdAt:-1}).limit(100).lean(),
    ClassroomInvitation.findOne({classroomId,kind:'LINK',status:'ACTIVE',expiresAt:{$gt:new Date()}}).select('+tokenCiphertext').sort({createdAt:-1}).lean()
  ]);
  // Keep the current class link available even after many email invitations.
  if(shared&&!rows.some(row=>row.id===shared.id))rows.unshift(shared);
  return {invitations:rows.map(invitationView),serverNow:new Date()};
}

const findInvitation = async secret => {
  if (typeof secret !== 'string' || !/^[a-f0-9]{64}$/.test(secret)) throw fail(404, 'INVITATION_NOT_FOUND', 'Link mời không hợp lệ.');
  const invitation = await ClassroomInvitation.findOne({ tokenHash: hashToken(secret) }).lean();
  if (!invitation || invitation.status === 'REVOKED' || new Date(invitation.expiresAt) <= new Date()) throw fail(410, 'INVITATION_EXPIRED', 'Link mời đã hết hạn hoặc được giáo viên thu hồi.');
  return invitation;
};
export async function previewInvitation(secret) {
  const invitation = await findInvitation(secret);
  const classroom = await Classroom.findOne({ id: invitation.classroomId, status: 'ACTIVE' }).select('id title description').lean();
  if (!classroom) throw fail(410, 'CLASSROOM_UNAVAILABLE', 'Lớp học này không còn nhận học viên.');
  const maskedEmail = invitation.email ? invitation.email.replace(/^(.{1,2}).*(@.*)$/, '$1***$2') : null;
  return { classroom, kind: invitation.kind, maskedEmail, expiresAt: invitation.expiresAt };
}

export async function acceptInvitation(secret, user) {
  const invitation = await findInvitation(secret);
  const { classroomId } = invitation;
  if (invitation.email && invitation.email !== emailOf(user)) throw fail(403, 'INVITATION_EMAIL_MISMATCH', 'Đăng nhập đúng email được mời để tham gia lớp này.');
  const classroom = await Classroom.findOne({ id: classroomId, status: 'ACTIVE' }).lean();
  if (!classroom) throw fail(410, 'CLASSROOM_UNAVAILABLE', 'Lớp học này không còn nhận học viên.');
  const existing = await ClassroomMember.findOne({ classroomId, userId: identity(user) }).lean();
  if (existing?.status === 'REVOKED') throw fail(403, 'CLASSROOM_ACCESS_REVOKED', 'Quyền vào lớp đã bị thu hồi. Chỉ giáo viên có thể khôi phục.');
  if (existing) return { classroomId, status: existing.status };
  if (invitation.status === 'USED' && invitation.claimedBy !== identity(user)) throw fail(409, 'INVITATION_USED', 'Lời mời này đã được sử dụng.');
  const invitedByEmail = Boolean(invitation.email) || await ClassroomInvitation.exists({ classroomId, email: emailOf(user), status: 'ACTIVE', expiresAt: { $gt: new Date() } });
  const status = invitedByEmail ? 'ACTIVE' : 'PENDING';
  const member = await ClassroomMember.findOneAndUpdate({ classroomId, userId: identity(user) }, { $setOnInsert: { id: crypto.randomUUID(), classroomId, userId: identity(user), email: emailOf(user), name: user.name || emailOf(user), status, joinedAt: new Date() } }, { upsert: true, returnDocument: 'after', runValidators: true }).lean();
  if (invitation.kind === 'EMAIL') await ClassroomInvitation.updateOne({ id: invitation.id, status: 'ACTIVE' }, { $set: { status: 'USED', claimedBy: identity(user) } });
  await recordAudit(user, 'ACCEPT_INVITATION', { classroomId, details: { status: member.status } });
  return { classroomId, status: member.status };
}

export async function acceptEmailInvitation(classroomId, user) {
  const classroom = await Classroom.findOne({ id: classroomId, status: 'ACTIVE' }).lean();
  if (!classroom) throw fail(404, 'CLASSROOM_NOT_FOUND', 'Không tìm thấy lớp học này.');
  const existing = await ClassroomMember.findOne({ classroomId, userId: identity(user) }).lean();
  if (existing?.status === 'REVOKED') throw fail(403, 'CLASSROOM_ACCESS_REVOKED', 'Chỉ giáo viên được khôi phục quyền vào lớp.');
  if (existing) return { classroomId, status: existing.status };
  const invitation = await ClassroomInvitation.findOne({ classroomId, email: emailOf(user), status: 'ACTIVE', expiresAt: { $gt: new Date() } }).lean();
  if (!invitation) throw fail(403, 'INVITATION_REQUIRED', 'Email này chưa có lời mời hợp lệ.');
  await ClassroomMember.updateOne({ classroomId, userId: identity(user) }, { $setOnInsert: { id: crypto.randomUUID(), classroomId, userId: identity(user), email: emailOf(user), name: user.name || emailOf(user), status: 'ACTIVE', joinedAt: new Date() } }, { upsert: true, runValidators: true });
  // Keep the invitation usable if the membership write fails transiently.
  await ClassroomInvitation.updateOne({ id: invitation.id, status: 'ACTIVE' }, { $set: { status: 'USED', claimedBy: identity(user) } });
  return { classroomId, status: 'ACTIVE' };
}

export async function decideMember(classroomId, memberId, user, input) {
  await classAccess(classroomId, user, true);
  if (!['ACTIVE', 'REVOKED'].includes(input.status)) throw fail(422, 'INVALID_MEMBER_STATUS', 'Trạng thái học viên không hợp lệ.');
  const member = await ClassroomMember.findOneAndUpdate({ classroomId, id: memberId }, { $set: { status: input.status, reason: text(input.reason || '', 500), decidedBy: identity(user) } }, { returnDocument: 'after', runValidators: true }).lean();
  if (!member) throw fail(404, 'MEMBER_NOT_FOUND', 'Không tìm thấy học viên.');
  await recordAudit(user, input.status === 'ACTIVE' ? 'APPROVE_MEMBER' : 'REVOKE_MEMBER', { classroomId, details: { memberId, userId: member.userId } });
  return member;
}
export async function revokeInvitation(classroomId, invitationId, user) {
  await classAccess(classroomId, user, true);
  const result = await ClassroomInvitation.updateOne({ classroomId, id: invitationId }, { $set: { status: 'REVOKED' } });
  if (!result.matchedCount) throw fail(404, 'INVITATION_NOT_FOUND', 'Không tìm thấy lời mời.');
  await recordAudit(user, 'REVOKE_INVITATION', { classroomId, details: { invitationId } });
  return { revoked: true };
}

export async function createAssessment(classroomId, user, input) {
  await classAccess(classroomId, user, true);
  const essayCount = input.essayCount === 4 ? 4 : 3;
  return (await ClassroomAssessment.create({ classroomId, title: text(input.title || 'Đề thi thử', 180, true), instructions: 'Làm trắc nghiệm trực tiếp. Phần tự luận nộp ảnh hoặc PDF theo từng câu.', questions: makeQuestions(essayCount), durationMinutes: 90 })).toObject();
}
export async function importK51Assessment(classroomId, user) {
  await classAccess(classroomId, user, true);
  const existing = await ClassroomAssessment.findOne({ classroomId, templateKey: K51_TEMPLATE_KEY }).lean();
  if (existing?.deletedAt) throw fail(409, 'ASSESSMENT_DELETED', 'Đề K51 đang ở mục Đã xóa. Khôi phục đề ở mục đó để tiếp tục.');
  if (existing) return existing;
  const values = validateAssessment(k51VietnameseAssessment, true);
  let row;
  try { row = (await ClassroomAssessment.create({ ...values, classroomId, templateKey: K51_TEMPLATE_KEY, status: 'DRAFT' })).toObject(); }
  catch (error) { if (error.code !== 11000) throw error; return ClassroomAssessment.findOne({ classroomId, templateKey: K51_TEMPLATE_KEY }).lean(); }
  await recordAudit(user, 'IMPORT_K51_ASSESSMENT', { classroomId, assessmentId: row.id, details: { templateKey: K51_TEMPLATE_KEY, durationMinutes: 120, mcPoints: 5, essayPoints: 5 } });
  return row;
}
