import crypto from 'node:crypto';
import { fail } from './policy.js';

const key = () => {
  const secret = process.env.CLASSROOM_INVITE_SECRET || process.env.OTP_SECRET || process.env.SESSION_SECRET || process.env.JWT_SECRET;
  if (!secret) throw fail(503, 'INVITE_SECRET_REQUIRED', 'Cần cấu hình CLASSROOM_INVITE_SECRET hoặc secret hiện có để lưu link mời bền vững.');
  return crypto.createHash('sha256').update('m4a:classroom-invitation:v1:').update(secret).digest();
};
export function sealInvitationToken(token) {
  const iv = crypto.randomBytes(12), cipher = crypto.createCipheriv('aes-256-gcm', key(), iv);
  const encrypted = Buffer.concat([cipher.update(token, 'utf8'), cipher.final()]);
  return [iv, cipher.getAuthTag(), encrypted].map(buffer => buffer.toString('base64url')).join('.');
}
export function openInvitationToken(value) {
  if (!value) return null;
  try {
    const [iv, tag, encrypted] = value.split('.').map(part => Buffer.from(part,'base64url'));
    const cipher = crypto.createDecipheriv('aes-256-gcm', key(), iv);cipher.setAuthTag(tag);
    return Buffer.concat([cipher.update(encrypted), cipher.final()]).toString('utf8');
  } catch { return null; }
}
