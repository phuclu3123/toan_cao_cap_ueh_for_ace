import { emailDate, renderEmailDocument } from '../../../platform/mail/emailDocument.js';

export function renderOtpEmail(email, name, otpCode, otpExpiresAt) {
  const expires = emailDate(otpExpiresAt);
  const configuredSupport = process.env.NOTIFICATION_REPLY_TO?.trim();
  const support = /^[^\s@<>]+@[^\s@<>]+\.[^\s@<>]+$/.test(configuredSupport || '') ? configuredSupport : '';
  return {
    subject: `${otpCode} là mã xác minh M4A của bạn`,
    ...renderEmailDocument({
      title: 'Khôi phục mật khẩu',
      category: 'Bảo mật / Mã xác minh',
      preheader: `Mã OTP: ${otpCode}. Dùng một lần để khôi phục mật khẩu M4A. Không chia sẻ mã này.`,
      paragraphs: [`Xin chào ${name || 'bạn'},`, 'M4A nhận được yêu cầu khôi phục mật khẩu cho tài khoản gắn với địa chỉ email này. Nhập mã dưới đây tại cửa sổ khôi phục mật khẩu bạn đang mở.'],
      code: { value: otpCode, description: expires ? `Có hiệu lực đến ${expires}.` : 'Mã có thời hạn sử dụng ngắn. Nếu mã hết hạn, hãy yêu cầu mã mới.' },
      detailsTitle: 'Thông tin xác minh',
      details: [['Email tài khoản', email], ...(expires ? [['Hết hạn lúc', expires]] : [])],
      steps: ['Quay lại cửa sổ khôi phục mật khẩu trên website M4A và nhập mã xác minh.', 'Chọn mật khẩu mới, hoàn tất xác nhận rồi đăng nhập lại.'],
      notice: { title: 'Không chia sẻ mã xác minh', body: 'Không gửi mã này cho bất kỳ ai, kể cả người tự nhận là nhân viên hỗ trợ. Nếu không yêu cầu khôi phục mật khẩu, bạn có thể bỏ qua email này; yêu cầu chỉ hoàn tất sau khi xác minh mã và đặt mật khẩu mới.' },
      support,
      reason: 'Đây là email bảo mật được gửi theo yêu cầu khôi phục mật khẩu. Email này không đăng ký bạn vào danh sách nhận tin giới thiệu.',
    }),
  };
}
