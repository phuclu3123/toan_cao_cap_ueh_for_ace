// Shared presentation only. Callers own event wording, URLs and delivery policy.
import { emailEscape, renderEmailLayout } from './emailLayout.js';
export { emailEscape };

export function emailDate(value) {
  if (!value) return '';
  const date = new Date(value);
  if (!Number.isFinite(+date)) return '';
  return new Intl.DateTimeFormat('vi-VN', { day: '2-digit', month: '2-digit', year: 'numeric', hour: '2-digit', minute: '2-digit', second: '2-digit', hour12: false, timeZone: 'Asia/Ho_Chi_Minh' }).format(date) + ' (UTC+7)';
}

export function renderEmailDocument({ title, category, preheader, paragraphs = [], details = [], detailsTitle = 'Thông tin xác nhận', steps = [], stepsTitle = '', notice, action, support = '', reason, unsubscribeUrl, code }) {
  const rows = details.filter(([, value]) => value !== undefined && value !== null && String(value).trim() !== '');
  const help = support ? `Liên hệ ${support} và gửi kèm thông tin liên quan để được hỗ trợ.` : 'Mở website, chọn mục Liên hệ và gửi thông tin cần hỗ trợ.';
  const text = [
    code ? `Mã xác minh: ${code.value}\n${code.description}` : '',
    'α∫M4A · Math for all · Aim for A', category, title, ...paragraphs,
    rows.length ? `${detailsTitle}\n${rows.map(([label, value]) => `${label}: ${value}`).join('\n')}` : '',
    steps.length ? `${stepsTitle || 'Tiếp theo'}\n${steps.map((step, index) => `${index + 1}. ${step}`).join('\n')}` : '',
    notice ? `${notice.title}\n${notice.body}` : '',
    action ? `${action.label}: ${action.url}` : '', 'Cần hỗ trợ? ' + help, reason,
    unsubscribeUrl ? `Ngừng nhận email giới thiệu khóa học: ${unsubscribeUrl}` : '',
  ].filter(Boolean).join('\n\n');
  const html = renderEmailLayout({ title, category, preheader, paragraphs, rows, detailsTitle, steps, stepsTitle, notice, action, support, reason, unsubscribeUrl, code });
  return { html, text };
}
