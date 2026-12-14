import { useEffect } from 'react';

/**
 * Bidirectional Scroll Reveal ("Comes and Goes Smoothly on Scroll")
 * Hysteresis-guarded thresholds prevent flicker at viewport edges and reset cleanly on route changes.
 */
export function useScrollReveal(routeKey: string) {
  useEffect(() => {
    const targets = document.querySelectorAll<HTMLElement>(
      '.reveal-on-scroll, .reveal-rows, .scroll-reveal, [data-reveal]'
    );
    if (!targets.length) return;

    let rafPending = false;

    function updateVisibility() {
      const vh = window.innerHeight || document.documentElement.clientHeight;
      const docHeight = document.documentElement.scrollHeight;
      const atPageBottom = window.scrollY + vh >= docHeight - 60;
      const enterBottom = atPageBottom ? vh : vh * 0.92;
      const exitBottom = vh * 0.97;
      const enterTop = vh * 0.14;
      const exitTop = vh * 0.08;

      for (let i = 0; i < targets.length; i++) {
        const el = targets[i];
        const rect = el.getBoundingClientRect();
        const currentlyVisible =
          el.classList.contains('is-visible') ||
          el.classList.contains('revealed') ||
          el.classList.contains('is-revealed');

        const isTall = rect.height > vh * 0.72;
        const effectiveEnterTop = isTall ? 20 : enterTop;
        const effectiveExitTop = isTall ? -10 : exitTop;

        if (!currentlyVisible) {
          if (rect.top <= enterBottom && rect.bottom >= effectiveEnterTop) {
            el.classList.add('is-visible', 'revealed', 'is-revealed');
            el.removeAttribute('data-scroll-pos');
          } else {
            el.setAttribute('data-scroll-pos', rect.bottom < effectiveEnterTop ? 'above' : 'below');
          }
        } else {
          if (rect.top > exitBottom) {
            el.setAttribute('data-scroll-pos', 'below');
            el.classList.remove('is-visible', 'revealed', 'is-revealed');
          } else if (rect.bottom < effectiveExitTop) {
            el.setAttribute('data-scroll-pos', 'above');
            el.classList.remove('is-visible', 'revealed', 'is-revealed');
          }
        }
      }
    }

    function scheduleCheck() {
      if (!rafPending) {
        rafPending = true;
        requestAnimationFrame(() => {
          rafPending = false;
          updateVisibility();
        });
      }
    }

    window.addEventListener('scroll', scheduleCheck, { passive: true });
    window.addEventListener('resize', scheduleCheck, { passive: true });
    updateVisibility();
    const timerId = window.setTimeout(updateVisibility, 120);

    return () => {
      window.removeEventListener('scroll', scheduleCheck);
      window.removeEventListener('resize', scheduleCheck);
      window.clearTimeout(timerId);
    };
  }, [routeKey]);
}
