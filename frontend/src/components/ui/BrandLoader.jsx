import { useState } from 'react';
import './BrandLoader.css';

export default function BrandLoader({ label = 'Đang mở nội dung cho bạn…', compact = false, phase = 'page' }) {
  const [paused, setPaused] = useState(false);
  return <div className={`brand-loader${compact ? ' brand-loader--compact' : ''}${paused ? ' is-paused' : ''}`} data-loading-phase={phase}>
    <div className="brand-loader-inner">
      <div className="brand-loader-signature"><img src="/images/brand/aim4a-mark.png" width="46" height="46" alt="α∫M4A"/><span>Một góc nhỏ. Muôn điều hay.</span></div>
      <div className="brand-loader-copy"><span className="brand-loader-note">Toán dành cho bạn, cho mọi người.</span><h2>Math for all.<br/><em>Aim for A.</em></h2><p>Mỗi điều hiểu thêm,<br/> một bước tiến xa.</p><div className="brand-loader-state"><div className="brand-loader-progress" aria-hidden="true"><i/><i/><i/><i/></div><span role="status" aria-live="polite">{label}</span></div><button type="button" className="brand-loader-pause" onClick={() => setPaused(value => !value)} aria-pressed={paused}>{paused ? 'Tiếp tục hiệu ứng tải' : 'Tạm dừng hiệu ứng tải'}</button></div>
      <div className="brand-loader-scene" aria-hidden="true"><img src="/images/brand/learning-bloom.svg" width="640" height="400" alt=""/><span className="brand-loader-sticker">Học thêm một chút,<br/><em>hiểu thêm thật nhiều.</em></span><span className="brand-loader-equation">f′(x) = 2x<svg viewBox="0 0 140 18"><path d="M3 10q35-14 68-2t65-4" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round"/></svg></span><span className="brand-loader-grade">A<span>+</span></span></div>
      <footer className="brand-loader-footer"><span>Học để hiểu.</span><span>Làm được.</span><span>Tiến bộ theo cách của bạn. <svg viewBox="0 0 80 24" aria-hidden="true"><path d="M3 13q26 19 64-5m-12-3 15 2-7 13" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/></svg></span></footer>
    </div>
  </div>;
}
