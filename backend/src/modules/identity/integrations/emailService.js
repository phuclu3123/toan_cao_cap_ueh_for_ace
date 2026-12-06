import nodemailer from 'nodemailer';
import { getEmailDeliveryConfiguration } from '../config/passwordResetConfig.js';

import { renderOtpEmail } from './otpEmail.js';

export const sendOtpEmail = async (email, name, otpCode, otpExpiresAt) => {
  const delivery = getEmailDeliveryConfiguration();
  const { resend, smtp } = delivery;
  const allowMockEmail = delivery.mockEnabled;

  const emailDocument = renderOtpEmail(email, name, otpCode, otpExpiresAt);

  // Priority 1: Resend API (Preferred when RESEND_API_KEY is available)
  if (resend.enabled) {
    try {
      const response = await fetch('https://api.resend.com/emails', {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${resend.apiKey}`,
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          from: resend.from,
          to: [email],
          ...emailDocument
        }),
        signal: AbortSignal.timeout(10_000)
      });

      const resData = await response.json().catch(() => ({}));
      if (response.ok) {
        console.log(`[RESEND API SUCCESS] Gửi OTP thành công tới ${email}. Resend ID: ${resData.id}`);
        return { success: true, isMock: false, resendId: resData.id };
      } else {
        console.warn('[Email] Resend rejected the OTP email:', resData.message || response.status);
      }
    } catch (err) {
      console.error('[RESEND API FETCH ERROR]', err.message);
    }
  }

  // Priority 2: Gmail SMTP (Fallback when EMAIL_USER and EMAIL_PASS are set)
  if (smtp.enabled) {
    try {
      const transporter = nodemailer.createTransport({
        host: smtp.host,
        port: smtp.port,
        secure: smtp.secure,
        auth: { user: smtp.user, pass: smtp.password }
      });

      const mailOptions = {
        from: `"Hệ thống Hỗ trợ Học tập UEH TCC" <${smtp.user}>`,
        to: email,
        ...emailDocument
      };

      await transporter.sendMail(mailOptions);
      console.log(`[GMAIL SMTP SUCCESS] Gửi mã OTP thành công tới ${email}`);
      return { success: true, isMock: false };
    } catch (err) {
      console.error('[GMAIL SMTP ERROR] Lỗi gửi mail:', err.message);
      if (err.message.includes('Invalid login') || err.message.includes('535-5.7.8')) {
        console.error('=> GỢI Ý: Google không cho phép dùng mật khẩu Gmail thông thường. Bạn PHẢI tạo "Mật khẩu ứng dụng" (App Password) gồm 16 chữ cái trong Google Account và dùng nó làm EMAIL_PASS.');
      }
    }
  }

  if (!allowMockEmail) {
    const error = new Error('OTP email delivery is unavailable');
    error.code = 'EMAIL_DELIVERY_UNAVAILABLE';
    throw error;
  }

  // Explicit local-development fallback only.
  console.warn('[Email] Mock email mode is enabled for local development.');
  console.warn(`[Email] OTP for ${email}: ${otpCode} (expires ${otpExpiresAt})`);

  return { 
    success: true, 
    isMock: true, 
    message: 'Mã OTP đã được tạo.' 
  };
};
