import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, X } from 'lucide-react';
import { safeSessionStorage } from '../../utils/safeStorage';
import '../../assets/styles/SiteAnnouncement.css';

const dismissalKey = 'm4a_announcement_solow_20261208';

export default function SiteAnnouncement() {
  const [dismissed, setDismissed] = useState(() => safeSessionStorage.getItem(dismissalKey) === 'closed');
  if (dismissed) return null;
  return <aside className="site-announcement" aria-label="Thông tin mới từ M4A">
    <div className="site-announcement-inner">
      <div className="site-announcement-course"><p><strong>Tự học Toán cao cấp</strong><span>Đang mở miễn phí</span></p><Link to="/course/tu-hoc-toan-cao-cap">Vào học <ArrowUpRight size={14} aria-hidden="true"/></Link></div>
      <div className="site-announcement-updates"><Link className="site-announcement-offer" to="/course/mo-hinh-solow">Mô Hình Solow <span>· Khóa học mới đã mở</span><ArrowUpRight size={14} aria-hidden="true"/></Link><Link to="/flashcards/cheatsheet#chuyen-de-10--solow-technology">Sổ công thức <ArrowUpRight size={14} aria-hidden="true"/></Link></div>
      <button type="button" aria-label="Đóng thông báo đầu trang" onClick={() => {safeSessionStorage.setItem(dismissalKey, 'closed');setDismissed(true);}}><X size={16}/></button>
    </div>
  </aside>;
}
