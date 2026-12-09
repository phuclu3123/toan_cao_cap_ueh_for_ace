import { useEffect, useId, useLayoutEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { Check, Monitor, Moon, Sun } from 'lucide-react';
import useExclusiveOverlay from '../hooks/useExclusiveOverlay';
import '../assets/styles/ThemeControl.css';

const modes = [
  { value: 'system', Icon: Monitor },
  { value: 'light', Icon: Sun },
  { value: 'dark', Icon: Moon },
];

export default function ThemeControl({ theme, preference, onChange, mobile = false, language = 'vi' }) {
  const english = language === 'en';
  const labels = english ? { system: 'Use device setting', light: 'Light', dark: 'Dark' } : { system: 'Theo thiết bị', light: 'Sáng', dark: 'Tối' };
  const heading = english ? 'Appearance' : 'Giao diện';
  const [open, setOpen] = useState(false);
  const [position, setPosition] = useState({ top: 0, left: 0 });
  const triggerRef = useRef(null);
  const menuRef = useRef(null);
  const menuId = useId();
  useExclusiveOverlay(open,()=>setOpen(false),{hostRef:triggerRef});
  const Icon = preference === 'system' ? Monitor : theme === 'dark' ? Moon : Sun;

  useLayoutEffect(() => {
    if (!open || mobile) return;
    const place = () => {
      const trigger = triggerRef.current.getBoundingClientRect();
      const menu = menuRef.current.getBoundingClientRect();
      setPosition({
        left: Math.max(12, Math.min(trigger.right - menu.width, window.innerWidth - menu.width - 12)),
        top: trigger.bottom + menu.height + 10 <= window.innerHeight - 12
          ? trigger.bottom + 10 : Math.max(12, trigger.top - menu.height - 10),
      });
    };
    place();
    window.addEventListener('resize', place);
    window.addEventListener('scroll', place, true);
    return () => {
      window.removeEventListener('resize', place);
      window.removeEventListener('scroll', place, true);
    };
  }, [open, mobile]);

  useEffect(() => {
    if (!open) return;
    menuRef.current.querySelector('[aria-checked="true"]')?.focus({ preventScroll: true });
    const dismiss = event => {
      if (!menuRef.current?.contains(event.target) && !triggerRef.current?.contains(event.target)) setOpen(false);
    };
    document.addEventListener('pointerdown', dismiss);
    document.addEventListener('focusin', dismiss);
    return () => {
      document.removeEventListener('pointerdown', dismiss);
      document.removeEventListener('focusin', dismiss);
    };
  }, [open]);

  const close = () => { setOpen(false); triggerRef.current?.focus({ preventScroll: true }); };
  const handleKeys = event => {
    if (event.key === 'Escape') { event.preventDefault(); event.stopPropagation(); close(); return; }
    if (event.key === 'Tab') { close(); return; }
    const options = [...menuRef.current.querySelectorAll('[role="menuitemradio"]')];
    const current = options.indexOf(document.activeElement);
    let next;
    if (event.key === 'ArrowDown') next = (current + 1) % options.length;
    if (event.key === 'ArrowUp') next = (current - 1 + options.length) % options.length;
    if (event.key === 'Home') next = 0;
    if (event.key === 'End') next = options.length - 1;
    if (next !== undefined) { event.preventDefault(); event.stopPropagation(); options[next].focus(); }
  };

  const menu = open && <div ref={menuRef} id={menuId} role="menu" aria-label={heading}
    className={`theme-menu overlay-popover-active${mobile ? ' is-mobile' : ''}`} style={mobile ? undefined : position}
    onKeyDown={handleKeys}>
    <div className="theme-menu-heading">{heading}</div>
    {modes.map(({ value, Icon: ModeIcon }) => <button key={value} type="button" role="menuitemradio"
      aria-checked={preference === value} tabIndex={preference === value ? 0 : -1}
      className="theme-menu-option" onClick={() => { onChange(value); close(); }}>
      <ModeIcon size={18} aria-hidden="true" /><span>{labels[value]}</span>
      {preference === value && <Check size={16} className="theme-menu-check" aria-hidden="true" />}
    </button>)}
  </div>;

  return <div className={`theme-control${mobile ? ' is-mobile' : ''}`}>
    <button ref={triggerRef} type="button" className={mobile ? 'mobile-control-btn theme-control-trigger' : 'control-btn theme-control-trigger'}
      title={`${heading}: ${labels[preference]}`} aria-label={`${heading}: ${labels[preference]}`}
      aria-haspopup="menu" aria-expanded={open} aria-controls={open ? menuId : undefined}
      onClick={() => setOpen(value => !value)}
      onKeyDown={event => { if (event.key === 'ArrowDown' || event.key === 'ArrowUp') { event.preventDefault(); setOpen(true); } }}>
      <Icon size={18} aria-hidden="true" />{mobile && <span>{labels[preference]}</span>}
    </button>
    {mobile ? menu : menu && createPortal(menu, document.body)}
  </div>;
}
