import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

const REVEAL_SELECTOR = [
  '.hp-reveal',
  '.learning-atmosphere',
  '.section-title',
  '.operating-panel',
  '.product-card',
  '.flow-step',
  '.news-feature',
  '.news-item',
  '.course-catalog-card',
  '.elearning-card',
  '.concept-card',
  '.se-question-item',
  '.exam-room-card',
  '.midterm-room-card',
  '.article-row-vertical',
  '.headline-story-vertical',
  '.doc-card',
  '.list-item-card',
  '.api-doc-card',
  '.exam-ticket',
  '.exam-teacher-note',
  '.hp-hero-copy', '.hp-publications', '.hp-catalog-inner', '.hp-mementos-heading', '.hp-mementos-body',
  '.hp-about-note', '.hp-consult-copy', '.consult-guided-form', '.hp-math-lab', '.article-deck-stage',
  '.study-welcome', '.section-title-split', '.courses-hero-copy', '.courses-lesson-preview', '.enroll-panel',
  '.course-sample-section > .container > header', '.course-sample-note',
  '.resources-banner-copy', '.library-index-card', '.resources-control-panel', '.resource-quality-strip',
  '.exam-hero-copy', '.exam-source-showcase', '.exam-section-heading', '.exam-filter-row',
  '.exam-catalog-intro', '.journal-intro', '.blog-search', '.journal-filter-bar',
  '.reading-header', '.blog-header', '.blog-toolbar', '.qa-explore-row', '.qa-feed-search-form',
  '.qa-tags-scroll-wrap', '.qa-feed-filter-bar', '.qa-profile-identity-card', '.qa-profile-stats-card',
  '.qa-profile-tabs-rail', '.qa-profile-empty-panel', '.profile-heading', '.profile-identity',
  '.profile-settings', '.profile-course-card', '.admin-heading', '.admin-sheet', '.fc-lock-intro', '.fc-lock-panel',
  '.cd-hero__copy', '.cd-hero__art', '.cd-section-heading', '.cd-lesson',
  '.study-heading', '.study-meta', '.study-tabs', '.study-panel-heading',
  '.study-article > h2', '.study-condition', '.study-definition', '.study-prose',
  '.math-explorer', '.study-worked', '.study-errors', '.study-references',
  '.study-filters', '.study-flashcard', '.study-question',
  '.study-stat-strip', '.study-history', '.study-empty', '[data-scroll-reveal]'
].join(',');

export default function MotionOrchestrator() {
  const { pathname } = useLocation();

  useEffect(() => {
    const root = document.getElementById('main-content');
    if (!root || !('IntersectionObserver' in window)) return undefined;
    const preference = window.matchMedia('(prefers-reduced-motion: reduce)');
    const tracked = new Set();
    let frame = 0;
    document.documentElement.classList.add('motion-enhanced');
    const reveal = item => {
      item.classList.add('is-revealed');
      item.dataset.revealState = 'visible';
    };
    const reset = item => {
      if (preference.matches || item.contains(document.activeElement)) return;
      item.classList.remove('is-revealed');
      item.dataset.revealState = 'ready';
    };
    const revealEntries = entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) reveal(entry.target);
      });
    };
    // Start inside the visible viewport, so the visitor actually sees the
    // entrance. Observing persists across exits to support both scroll directions.
    const observer = new IntersectionObserver(revealEntries, { rootMargin: '0px 0px -56px 0px', threshold: 0 });
    // Entry and exit use different boundaries. An entry observer with a
    // negative margin alone cannot re-arm items leaving below the viewport:
    // its exit fires while the last 56px are still visible.
    const presenceObserver = new IntersectionObserver(entries => {
      entries.forEach(entry => { if (!entry.isIntersecting) reset(entry.target); });
    }, { rootMargin: '96px 0px', threshold: 0 });

    const scan = () => {
      frame = 0;
      tracked.forEach(item => {
        if (item.isConnected) return;
        observer.unobserve(item);
        presenceObserver.unobserve(item);
        tracked.delete(item);
      });
      root.querySelectorAll(REVEAL_SELECTOR).forEach(item => {
        if (tracked.has(item)) return;
        tracked.add(item);
        // One moving layer per composition preserves existing artwork transforms.
        if (item.parentElement?.closest('.reveal-item')) return;
        item.classList.add('reveal-item');
        const siblings = [...item.parentElement.children].filter(sibling => sibling.matches(REVEAL_SELECTOR));
        item.style.setProperty('--reveal-delay', `${Math.min(siblings.indexOf(item), 3) * 45}ms`);
        if (preference.matches || item.contains(document.activeElement)) reveal(item);
        else reset(item);
        observer.observe(item);
        presenceObserver.observe(item);
      });
    };
    const scheduleScan = () => { if (!frame) frame = window.requestAnimationFrame(scan); };
    const mutations = new MutationObserver(records => {
      // Drag trails and geometry toys do not contain revealable reading content.
      // Their short-lived SVG clones must not rescan the whole page while dragging.
      if (records.some(record => !record.target.closest?.('.qa-margin-art'))) scheduleScan();
    });
    // Lazy routes and fetched lists are discovered without a scroll listener.
    mutations.observe(root, { childList: true, subtree: true });
    const handlePreference = () => {
      if (preference.matches) {
        tracked.forEach(reveal);
      } else {
        tracked.forEach(item => {
          const bounds = item.getBoundingClientRect();
          if (bounds.top < innerHeight && bounds.bottom > 0) reveal(item);
          else reset(item);
        });
      }
    };
    const handleFocus = event => {
      const item = event.target.closest('.reveal-item');
      if (item) reveal(item);
    };
    // IntersectionObserver owns scroll work; there is no per-frame page scan,
    // persistent animation loop, or React state update while scrolling.
    preference.addEventListener('change', handlePreference);
    root.addEventListener('focusin', handleFocus);
    scheduleScan();

    return () => {
      window.cancelAnimationFrame(frame);
      mutations.disconnect();
      observer.disconnect();
      presenceObserver.disconnect();
      preference.removeEventListener('change', handlePreference);
      root.removeEventListener('focusin', handleFocus);
      tracked.forEach(item => item.classList.add('is-revealed'));
    };
  }, [pathname]);

  return null;
}
