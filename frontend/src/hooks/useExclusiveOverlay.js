import { useEffect,useId,useRef } from 'react';
import '../assets/styles/OverlayLayers.css';

const OPEN_EVENT='m4a:overlay:opened';

// Peer popovers share one active slot. Controls inside a lesson/PDF/mobile
// drawer use that container's scope so opening a child never closes its parent.
export default function useExclusiveOverlay(open,onClose,{scope='global',kind='popover',hostRef}={}) {
  const id=useId(),closeRef=useRef(onClose);
  useEffect(()=>{closeRef.current=onClose;},[onClose]);
  useEffect(()=>{
    if(!open)return;
    const currentScope=hostRef?.current?.closest('[data-overlay-scope]')?.dataset.overlayScope || scope;
    const dismiss=event=>{
      const other=event.detail;
      if(!other || other.id===id)return;
      if(other.kind==='modal' || other.scope===currentScope || (other.scope==='global' && currentScope!=='global'))closeRef.current?.();
    };
    window.addEventListener(OPEN_EVENT,dismiss);
    window.dispatchEvent(new CustomEvent(OPEN_EVENT,{detail:{id,scope:currentScope,kind}}));
    return()=>window.removeEventListener(OPEN_EVENT,dismiss);
  },[open,id,scope,kind,hostRef]);
}

const locks=new Set();let originalOverflow='';
export function lockOverlayScroll() {
  if(!locks.size)originalOverflow=document.body.style.overflow;
  const token=Symbol();locks.add(token);document.body.style.overflow='hidden';
  return()=>{locks.delete(token);if(!locks.size)document.body.style.overflow=originalOverflow;};
}
