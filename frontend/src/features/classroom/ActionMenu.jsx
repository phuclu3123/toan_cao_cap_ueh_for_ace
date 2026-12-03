import { Children, cloneElement, isValidElement, useEffect, useId, useRef, useState } from 'react';
import { ChevronDown, MoreHorizontal } from 'lucide-react';

function positionMenu(node, button) {
    if (!node?.matches(':popover-open')) return;
    const anchor = button.getBoundingClientRect();
    if(anchor.bottom<0 || anchor.top>window.innerHeight){node.hidePopover();return;}
    const gutter = 12, width = Math.min(240, window.innerWidth - gutter * 2);
    node.style.width = `${width}px`;
    node.style.maxHeight = `${window.innerHeight - gutter * 2}px`;
    const height = node.getBoundingClientRect().height;
    const below = window.innerHeight - anchor.bottom - gutter;
    node.style.left = `${Math.max(gutter, Math.min(window.innerWidth - width - gutter, anchor.right - width))}px`;
    node.style.top = `${Math.max(gutter, below >= height || anchor.top < height ? Math.min(anchor.bottom + 6, window.innerHeight - height - gutter) : anchor.top - height - 6)}px`;
}

export default function ActionMenu({ children, menuRef, compact = false }) {
  const id = useId(), trigger = useRef(null), [expanded, setExpanded] = useState(false);
  const place = () => positionMenu(menuRef.current, trigger.current);
  useEffect(() => {
    const node = menuRef.current;
    const toggle = event => setExpanded(event.newState === 'open');
    const reposition = event => { if(event.type==='resize'||!node.contains(event.target))positionMenu(node,trigger.current); };
    node.addEventListener('toggle', toggle);
    window.addEventListener('resize', reposition);
    window.addEventListener('scroll', reposition, true);
    return () => { node.removeEventListener('toggle', toggle); window.removeEventListener('resize', reposition); window.removeEventListener('scroll', reposition, true); };
  }, [menuRef]);
  const open = focusLast => {
    const node = menuRef.current;
    node.showPopover({ source: trigger.current }); place();
    const items = node.querySelectorAll('button:not(:disabled)');
    items[focusLast ? items.length - 1 : 0]?.focus({ preventScroll: true });
  };
  const navigate = event => {
    const items = [...menuRef.current.querySelectorAll('button:not(:disabled)')];
    const current = items.indexOf(document.activeElement);
    const next = event.key === 'ArrowDown' ? (current + 1) % items.length : event.key === 'ArrowUp' ? (current - 1 + items.length) % items.length : event.key === 'Home' ? 0 : event.key === 'End' ? items.length - 1 : null;
    if (next !== null) { event.preventDefault(); items[next]?.focus(); }
    if (event.key === 'Tab') menuRef.current.hidePopover();
  };
  return <span className="cr-action-menu-anchor">
    <button ref={trigger} type="button" className={`cr-menu-trigger${compact ? ' is-compact' : ''}`} popoverTarget={id} aria-label="Thao tác đề" aria-haspopup="menu" aria-controls={id} aria-expanded={expanded} onClick={event => {
      event.preventDefault();
      if (menuRef.current.matches(':popover-open')) menuRef.current.hidePopover();
      else if (event.detail === 0) open(false);
      else { menuRef.current.showPopover({ source: trigger.current }); place(); }
    }} onKeyDown={event => { if (event.key === 'ArrowDown' || event.key === 'ArrowUp') { event.preventDefault(); open(event.key === 'ArrowUp'); } }}>
      {compact ? <MoreHorizontal size={19}/> : <>Thao tác<ChevronDown size={14}/></>}
    </button>
    <div id={id} popover="auto" ref={menuRef} className="cr-action-menu" role="menu" aria-label="Thao tác đề" onKeyDown={navigate}>{Children.map(children, child => isValidElement(child) && child.type === 'button' ? cloneElement(child, {role:'menuitem',tabIndex:-1}) : child)}</div>
  </span>;
}
