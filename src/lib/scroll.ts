/** Native scrolling helpers (replaces the Lenis smooth-scroll library). */

const NAV_OFFSET = 80;

function prefersReducedMotion() {
  return typeof window !== 'undefined' && !!window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
}

/** Scroll to a `#section` id or a pixel offset, honouring reduced motion. */
export function scrollToTarget(target: string | number, offset = NAV_OFFSET) {
  const behavior: ScrollBehavior = prefersReducedMotion() ? 'auto' : 'smooth';
  if (typeof target === 'number') {
    window.scrollTo({ top: target, behavior });
    return;
  }
  const el = document.querySelector(target);
  if (!el) return;
  const top = el.getBoundingClientRect().top + window.scrollY - offset;
  window.scrollTo({ top, behavior });
}
