import { useLayoutEffect, useRef } from 'react';
import { useLocation, useNavigationType } from 'react-router-dom';

export default function ScrollManager() {
  const location = useLocation();
  const navigation = useNavigationType();
  const positions = useRef(new Map());
  const previousPath = useRef('');
  useLayoutEffect(() => {
    const { key, pathname, hash } = location;
    const samePage = previousPath.current === pathname;
    previousPath.current = pathname;
    let observer;
    let timer;
    let frame;
    const savedPosition = navigation === 'POP' ? positions.current.get(key) : null;
    const restore = () => {
      if (hash) {
        let targetId;
        try { targetId = decodeURIComponent(hash.slice(1)); } catch { return false; }
        const target = document.getElementById(targetId);
        if (!target) return false;
        target.scrollIntoView({ behavior: 'instant', block: 'start' });
      } else if (savedPosition) {
        window.scrollTo({ ...savedPosition, behavior: 'instant' });
        if (document.documentElement.scrollHeight - innerHeight < savedPosition.top) return false;
      } else if (!samePage) window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
      return true;
    };
    frame = requestAnimationFrame(() => {
      if (!restore() && (hash || savedPosition)) {
        // Anchors may belong to a lazy route that has not mounted yet.
        observer = new MutationObserver(() => { if (restore()) observer.disconnect(); });
        observer.observe(document.getElementById('main-content') || document.body, { childList: true, subtree: true });
        timer = setTimeout(() => observer.disconnect(), 4000);
      }
    });
    const remember = () => {
      positions.current.set(key, { top: window.scrollY, left: window.scrollX });
      if (positions.current.size > 80) positions.current.delete(positions.current.keys().next().value);
    };
    window.addEventListener('scroll', remember, { passive: true });
    const stopRestoring = () => observer?.disconnect();
    window.addEventListener('wheel', stopRestoring, { passive: true });
    window.addEventListener('touchstart', stopRestoring, { passive: true });
    window.addEventListener('keydown', stopRestoring);
    return () => { cancelAnimationFrame(frame); clearTimeout(timer); observer?.disconnect(); window.removeEventListener('scroll', remember); window.removeEventListener('wheel', stopRestoring); window.removeEventListener('touchstart', stopRestoring); window.removeEventListener('keydown', stopRestoring); };
  }, [location, navigation]);
  return null;
}
