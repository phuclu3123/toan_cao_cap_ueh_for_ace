import { useEffect, useId, useRef, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { ArrowUpRight, BookOpen, ChevronDown, Heart } from 'lucide-react';
import '../../assets/styles/GuideNavigation.css';

export default function GuideNavigation({ mobile = false, language = 'vi', onNavigate }) {
  const [open, setOpen] = useState(false);
  const ref = useRef(null), trigger = useRef(null), id = useId();
  const location = useLocation(), navigate = useNavigate(), en = language === 'en';
  const active = location.pathname.startsWith('/huong-dan') || location.pathname === '/20-10';
  useEffect(() => {
    if (!open) return;
    const outside = event => { if (!ref.current?.contains(event.target)) setOpen(false); };
    document.addEventListener('pointerdown', outside);
    return () => document.removeEventListener('pointerdown', outside);
  }, [open]);
  const follow = () => { setOpen(false); onNavigate?.(); };
  const focusLink = last => requestAnimationFrame(() => {
    const links = ref.current?.querySelectorAll('.nav-guide-options a');
    (last ? links?.[links.length - 1] : links?.[0])?.focus();
  });
  return <div className={`nav-guide ${mobile ? 'is-mobile' : ''}`} ref={ref}
    onBlur={event => { if (!event.currentTarget.contains(event.relatedTarget)) setOpen(false); }}
    onKeyDown={event => {
      if (event.key === 'Escape' && open) { event.preventDefault(); event.stopPropagation(); setOpen(false); trigger.current?.focus(); }
      if (['ArrowDown', 'ArrowUp', 'Home', 'End'].includes(event.key)) {
        event.preventDefault(); setOpen(true);
        const links = [...(ref.current?.querySelectorAll('.nav-guide-options a') || [])], index = links.indexOf(document.activeElement);
        if (!links.length || index < 0) focusLink(event.key === 'ArrowUp' || event.key === 'End');
        else links[event.key === 'Home' ? 0 : event.key === 'End' ? links.length - 1 : (index + (event.key === 'ArrowDown' ? 1 : -1) + links.length) % links.length]?.focus();
      }
    }}>
    <button ref={trigger} type="button" className={`${mobile ? 'mobile-link-item' : 'nav-link-item'} nav-guide-trigger ${active ? 'active' : ''}`}
      aria-expanded={open} aria-controls={id} onClick={() => setOpen(value => !value)}
      onDoubleClick={() => { follow(); navigate('/huong-dan'); }}
      title={en ? 'Click for options. Double-click to open the guide.' : 'Bấm để chọn. Nhấn đúp để mở hướng dẫn.'}>
      <span>{en ? 'Guide' : 'Hướng dẫn'}</span><ChevronDown size={14} aria-hidden="true"/>
    </button>
    {open && <div id={id} className="nav-guide-options" aria-label={en ? 'Guide links' : 'Các mục hướng dẫn'}>
      <Link to="/huong-dan" onClick={follow} aria-current={location.pathname.startsWith('/huong-dan') ? 'page' : undefined}><BookOpen size={19}/><span><strong>{en ? 'How to use M4A' : 'Hướng dẫn sử dụng'}</strong><small>{en ? 'Find a feature. Follow the steps.' : 'Tìm tính năng, xem từng bước.'}</small></span><ArrowUpRight size={15}/></Link>
      <Link to="/20-10" onClick={follow} aria-current={location.pathname === '/20-10' ? 'page' : undefined}><Heart size={19}/><span><strong>{en ? 'Little corner' : 'Góc nhỏ'}</strong><small>{en ? 'A little gift from M4A.' : 'Một món quà từ M4A.'}</small></span><ArrowUpRight size={15}/></Link>
    </div>}
  </div>;
}
