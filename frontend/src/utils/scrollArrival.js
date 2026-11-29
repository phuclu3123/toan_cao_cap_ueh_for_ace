// A bounded arrival per viewport pass; detach scroll work as soon as it settles.
export function createScrollArrival(node, property, { travel = .14, end = .25, smoothing = 180 } = {}) {
  const preference = matchMedia('(prefers-reduced-motion: reduce)');
  let frame = 0, lastTime = 0, listening = false, visible = false, settled = false;
  const distance = () => Math.min(innerWidth < 700 ? 36 : 120, innerWidth * travel);
  let position = distance(), target = position, measureNext = true, reachedEnd = false;

  const paint = () => node.style.setProperty(property, `${position.toFixed(2)}px`);
  const detach = () => {
    window.removeEventListener('scroll', scheduleMeasure);
    window.removeEventListener('resize', scheduleMeasure);
    listening = false;
  };
  const stopFrame = () => { cancelAnimationFrame(frame); frame = 0; lastTime = 0; };
  const settle = () => {
    position = target = 0; settled = true; paint(); detach(); stopFrame();
    node.dataset.arrivalState = 'settled';
  };
  const tick = time => {
    frame = 0;
    if (settled || !visible || document.visibilityState !== 'visible') return;
    if (measureNext) {
      const progress = Math.max(0, Math.min(1, (innerHeight * .98 - node.getBoundingClientRect().top) / (innerHeight * (.98 - end))));
      reachedEnd ||= progress === 1;
      target = reachedEnd ? 0 : distance() * (1 - progress);
      measureNext = false;
    }
    const elapsed = lastTime ? Math.min(time - lastTime, 50) : 16;
    lastTime = time;
    position += (target - position) * (1 - Math.exp(-elapsed / smoothing));
    paint();
    if (reachedEnd && position < .25) { settle(); return; }
    if (Math.abs(target - position) > .15) frame = requestAnimationFrame(tick);
    else lastTime = 0;
  };
  function scheduleMeasure() {
    measureNext = true;
    if (!frame && visible && !settled && document.visibilityState === 'visible') frame = requestAnimationFrame(tick);
  }
  const observer = new IntersectionObserver(entries => {
    visible = entries[0].isIntersecting;
    if (settled && visible) return;
    if (visible) {
      if (!listening) { window.addEventListener('scroll', scheduleMeasure, { passive: true }); window.addEventListener('resize', scheduleMeasure); listening = true; }
      node.dataset.arrivalState = 'entering'; scheduleMeasure();
    } else {
      detach(); stopFrame();
      if (!preference.matches && !node.contains(document.activeElement)) {
        settled = false; reachedEnd = false; measureNext = true;
        position = target = distance(); paint(); node.dataset.arrivalState = 'armed';
      }
    }
  }, { rootMargin: '100px 0px' });
  const arm = () => {
    settled = false;
    const bounds=node.getBoundingClientRect();
    const focusedInView=node.contains(document.activeElement) && bounds.bottom>0 && bounds.top<innerHeight;
    if (preference.matches || focusedInView) { settle(); observer.observe(node); return; }
    stopFrame(); detach(); settled = false; reachedEnd = false; measureNext = true;
    position = target = distance(); paint(); node.dataset.arrivalState = 'armed';
    observer.unobserve(node); observer.observe(node);
  };
  const handleVisibility = () => { if (document.visibilityState === 'visible') scheduleMeasure(); else stopFrame(); };
  preference.addEventListener('change', arm);
  document.addEventListener('visibilitychange', handleVisibility);
  arm();
  return {
    settle,
    dispose() { stopFrame(); detach(); observer.disconnect(); preference.removeEventListener('change', arm); document.removeEventListener('visibilitychange', handleVisibility); }
  };
}
