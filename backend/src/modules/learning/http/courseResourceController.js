import { fileURLToPath } from 'node:url';
import { findCourseResource } from '../config/courseResources.js';
import { getCourseAccess } from '../../access/index.js';
import { resolveSessionUser } from '../../identity/index.js';

export async function getCourseResource(req, res) {
  res.set('Cache-Control', 'private, no-store');
  res.vary('Cookie');
  const file = findCourseResource(req.params.courseId, req.params.resourceId);
  if (!file) return res.status(404).json({ success: false, message: 'Không tìm thấy tài liệu.' });
  try {
    const user = await resolveSessionUser(req);
    if (!user) return res.status(401).json({ success: false, message: 'Đăng nhập để mở tài liệu khóa học.' });
    const access = await getCourseAccess(user, req.params.courseId);
    if (!access.allowed) return res.status(403).json({ success: false, message: 'Kích hoạt khóa học để mở tài liệu.' });
    res.type('pdf');
    res.set('X-Content-Type-Options', 'nosniff');
    res.set('Content-Disposition', `inline; filename="${req.params.resourceId}.pdf"`);
    return res.sendFile(fileURLToPath(file), error => {
      if (error && !res.headersSent && !res.destroyed) res.status(error.statusCode === 404 ? 404 : 503).json({ success: false, message: 'Chưa mở được tài liệu. Vui lòng thử lại.' });
    });
  } catch (error) {
    return res.status(error.statusCode || 503).json({ success: false, message: 'Chưa xác nhận được quyền học. Vui lòng thử lại.' });
  }
}
