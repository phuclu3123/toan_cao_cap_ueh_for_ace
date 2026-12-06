export const emailEscape = value => String(value ?? '').replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;').replaceAll('"', '&quot;').replaceAll("'", '&#39;');
const font = 'Arial, Helvetica, sans-serif';
const heading = "'Segoe UI', Arial, Helvetica, sans-serif";

// A letter with one action, followed by its supporting record. Critical styles
// stay inline so the message remains readable in forwarded mail and Outlook.
export function renderEmailLayout({ title, preheader, paragraphs, rows, detailsTitle, steps, stepsTitle, notice, action, support, reason, unsubscribeUrl, code }) {
  const e = emailEscape;
  const site = action?.siteUrl || 'https://toancaocapueh.id.vn';
  const logo = new URL('/images/brand/aim4a-mark.png', site).href;
  return `<!doctype html>
<html lang="vi"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="color-scheme" content="light dark"><meta name="supported-color-schemes" content="light dark"><title>${e(title)}</title>
<style>
  body,table,td,a{-webkit-text-size-adjust:100%;-ms-text-size-adjust:100%}table{border-collapse:collapse}
  @media only screen and (max-width:600px){.mail-outer{padding:12px 10px!important}.mail-pad{padding-left:24px!important;padding-right:24px!important}.mail-title{font-size:29px!important;line-height:37px!important}.mail-label{width:36%!important}}
  @media (prefers-color-scheme:dark){body,.mail-bg{background-color:#101114!important}.mail-paper{background-color:#1b1c20!important;border-color:#3d3e46!important}.mail-title,.mail-section,.mail-value,.mail-ink{color:#f3f3f5!important}.mail-copy{color:#d0d1d8!important}.mail-muted,.mail-label{color:#b6b7c0!important}.mail-line{border-color:#3d3e46!important}.mail-soft{background-color:#25262c!important}.mail-button{background-color:#ededf3!important;color:#18181b!important}.mail-link{color:#d9d5ff!important}}
</style></head>
<body class="mail-bg" style="margin:0;padding:0;background-color:#f4f4f5;font-family:${font};color:#202124">
<div style="display:none;font-size:1px;line-height:1px;max-height:0;max-width:0;opacity:0;overflow:hidden;mso-hide:all">${e(preheader || paragraphs[0] || title)}</div>
<table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0" class="mail-bg" style="width:100%;background-color:#f4f4f5"><tr><td align="center" class="mail-outer" style="padding:32px 16px">
<!--[if mso]><table role="presentation" width="640" cellpadding="0" cellspacing="0" border="0"><tr><td><![endif]-->
<table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0" class="mail-paper" style="width:100%;max-width:640px;background-color:#ffffff;border:1px solid #e0e0e5">
<tr><td class="mail-pad" style="padding:28px 40px 26px">
  <table role="presentation" cellspacing="0" cellpadding="0" border="0"><tr>
    <td width="76" valign="middle" style="width:76px;padding-right:14px"><a href="${e(site)}"><img src="${e(logo)}" width="66" height="44" alt="Logo M4A" style="display:block;width:66px;height:44px;border:0"></a></td>
    <td valign="middle"><p class="mail-ink" style="margin:0;font-family:${heading};font-size:21px;line-height:27px;font-weight:800;letter-spacing:-.5px;color:#202124">M4A</p><p class="mail-muted" style="margin:2px 0 0;font-size:12px;line-height:19px;color:#6b6b73">Math for all · Aim for A</p></td>
  </tr></table>
</td></tr>
<tr><td class="mail-pad" style="padding:0 40px 0">
  <h1 class="mail-title" style="margin:0 0 18px;font-family:${heading};font-size:32px;line-height:40px;font-weight:800;letter-spacing:-.7px;color:#202124;overflow-wrap:anywhere">${e(title)}</h1>
  ${paragraphs.map(paragraph => `<p class="mail-copy" style="margin:0 0 12px;font-size:15px;line-height:25px;color:#41424b;overflow-wrap:anywhere">${e(paragraph).replaceAll('\n', '<br>')}</p>`).join('')}
</td></tr>
${action ? `<tr><td class="mail-pad" style="padding:10px 40px 24px"><table role="presentation" cellspacing="0" cellpadding="0" border="0"><tr><td bgcolor="#202124" class="mail-button" style="background-color:#202124;mso-padding-alt:13px 24px"><a href="${e(action.url)}" class="mail-button" style="display:inline-block;border:1px solid #202124;padding:13px 24px;font-size:14px;line-height:20px;font-weight:700;background-color:#202124;color:#ffffff;text-decoration:none;text-align:center;mso-padding-alt:0">${e(action.label)}</a></td></tr></table></td></tr>` : ''}
${code ? `<tr><td class="mail-pad" style="padding:10px 40px 24px"><table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0" class="mail-soft mail-line" style="background-color:#f5f5f7;border:1px solid #e2e2e7"><tr><td align="center" style="padding:22px 14px"><p class="mail-copy" style="margin:0 0 8px;font-size:13px;line-height:21px;color:#41424b">Mã xác minh dùng một lần (OTP)</p><p class="mail-ink" style="margin:0;font-family:Consolas,'Courier New',monospace;font-size:36px;line-height:46px;letter-spacing:6px;font-weight:700;color:#202124;white-space:nowrap;user-select:all;-webkit-user-select:all"><span dir="ltr">${e(code.value)}</span></p><p class="mail-copy" style="margin:10px 0 0;font-size:13px;line-height:21px;color:#41424b">${e(code.description)}</p></td></tr></table></td></tr>` : ''}
${rows.length ? `<tr><td class="mail-pad" style="padding:6px 40px 12px"><table width="100%" aria-label="${e(detailsTitle)}" cellspacing="0" cellpadding="0" border="0" style="width:100%;table-layout:fixed;border-collapse:collapse">${rows.map(([label, value]) => `<tr><th scope="row" align="left" valign="top" width="36%" class="mail-label mail-line" style="width:36%;padding:11px 16px 11px 0;border-top:1px solid #e7e7eb;font-size:13px;line-height:22px;font-weight:400;color:#6b6b73;overflow-wrap:anywhere">${e(label)}</th><td valign="top" class="mail-value mail-line" style="padding:11px 0;border-top:1px solid #e7e7eb;font-size:14px;line-height:22px;font-weight:600;color:#202124;overflow-wrap:anywhere;word-break:break-word">${e(value).replaceAll('\n', '<br>')}</td></tr>`).join('')}</table></td></tr>` : ''}
${steps.length ? `<tr><td class="mail-pad" style="padding:12px 40px 8px">${stepsTitle ? `<h2 class="mail-section" style="margin:0 0 12px;font-family:${heading};font-size:18px;line-height:26px;font-weight:800;color:#202124">${e(stepsTitle)}</h2>` : ''}${steps.length === 1 ? `<p class="mail-copy" style="margin:0;font-size:14px;line-height:24px;color:#41424b">${e(steps[0])}</p>` : `<ol class="mail-copy" style="margin:0;padding-left:20px;font-size:14px;line-height:24px;color:#41424b">${steps.map(step => `<li style="padding:0 0 8px 4px;overflow-wrap:anywhere">${e(step)}</li>`).join('')}</ol>`}</td></tr>` : ''}
${notice ? `<tr><td class="mail-pad" style="padding:14px 40px 8px"><p class="mail-copy" style="margin:0;font-size:13px;line-height:23px;color:#55555e"><strong class="mail-ink" style="font-weight:700;color:#202124">${e(notice.title)}.</strong> ${e(notice.body)}</p></td></tr>` : ''}
<tr><td class="mail-pad" style="padding:24px 40px 28px"><p class="mail-muted" style="margin:0 0 18px;font-size:13px;line-height:22px;color:#6b6b73">${support ? `Cần hỗ trợ? Gửi email tới <a class="mail-link" href="mailto:${e(support)}" style="color:#41424b;text-decoration:underline;overflow-wrap:anywhere">${e(support)}</a> kèm thông tin cần tra cứu.` : 'Cần hỗ trợ? Vào mục Liên hệ trên website và gửi thông tin cần tra cứu.'}</p><p class="mail-ink" style="margin:0;font-size:14px;font-weight:600;line-height:23px;color:#202124">Đội ngũ M4A</p></td></tr>
</table>
<!--[if mso]></td></tr></table><![endif]-->
<table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0" style="width:100%;max-width:640px"><tr><td class="mail-muted" style="padding:18px 10px 0;font-size:11px;line-height:19px;color:#73737c">
<p style="margin:0 0 8px">${e(reason)}</p>
${action ? `<p style="margin:0 0 8px">Nếu nút không mở được: <a class="mail-link" href="${e(action.url)}" style="color:#62626c;text-decoration:underline;word-break:break-all">${e(action.url)}</a></p>` : ''}
${unsubscribeUrl ? `<p style="margin:0"><a class="mail-link" href="${e(unsubscribeUrl)}" style="color:#62626c;text-decoration:underline">Ngừng nhận email giới thiệu khóa học</a></p>` : ''}
</td></tr></table>
</td></tr></table></body></html>`;
}
