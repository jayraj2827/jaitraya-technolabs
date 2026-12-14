import { useEffect, useState } from 'react';

export interface AdaptiveHeaderState {
  isDarkBand: boolean;
  isScrolled: boolean;
}

function isDarkSurface(el: Element | null): boolean {
  if (!el) return false;
  const explicit = el.getAttribute('data-header-theme');
  if (explicit === 'dark') return true;
  if (explicit === 'light') return false;
  const cls = typeof el.className === 'string' ? el.className : '';
  if (/surface-oled/.test(cls)) return true;
  if (/surface-paper|surface-slate/.test(cls)) return false;
  if (el.tagName === 'FOOTER') return true;
  if (window.getComputedStyle) {
    const bg = window.getComputedStyle(el).backgroundColor || '';
    const m = bg.match(/rgba?\((\d+),\s*(\d+),\s*(\d+)/);
    if (m) {
      const luma = 0.2126 * Number(m[1]) + 0.7152 * Number(m[2]) + 0.0722 * Number(m[3]);
      return luma < 128;
    }
  }
  return false;
}

/**
 * Watches vertical scroll position against <main> section bands and <footer>
 * so the sticky navbar adapts between pure OLED black and crisp white bands.
 */
export function useAdaptiveHeader(routeKey: string): AdaptiveHeaderState {
  const [headerState, setHeaderState] = useState<AdaptiveHeaderState>({
    isDarkBand: true,
    isScrolled: false
  });

  useEffect(() => {
    let rafId = 0;

    function syncHeader() {
      const header = document.getElementById('site-header');
      const headerHeight = header ? header.offsetHeight || 80 : 80;
      // Probe right at the navbar's bottom contact edge so any section touching it sets the navbar theme immediately
      const probeY = Math.max(1, headerHeight - 2);
      const bands = Array.from(document.querySelectorAll('main section, footer'));

      let activeBand: Element | null = null;
      for (let i = 0; i < bands.length; i++) {
        const rect = bands[i].getBoundingClientRect();
        if (rect.top <= probeY && rect.bottom > probeY) {
          activeBand = bands[i];
        }
      }

      if (!activeBand && bands.length) {
        const firstRect = bands[0].getBoundingClientRect();
        activeBand = firstRect.top > probeY ? bands[0] : bands[bands.length - 1];
      }

      const isScrolled = window.scrollY > 20;
      const isDarkBand = activeBand ? isDarkSurface(activeBand) : !isScrolled;

      setHeaderState((prev) =>
        prev.isDarkBand === isDarkBand && prev.isScrolled === isScrolled
          ? prev
          : { isDarkBand, isScrolled }
      );
    }

    function scheduleSync() {
      if (!rafId) {
        rafId = requestAnimationFrame(() => {
          rafId = 0;
          syncHeader();
        });
      }
    }

    window.addEventListener('scroll', scheduleSync, { passive: true });
    window.addEventListener('resize', scheduleSync, { passive: true });
    syncHeader();
    const timerId = window.setTimeout(syncHeader, 80);

    return () => {
      window.removeEventListener('scroll', scheduleSync);
      window.removeEventListener('resize', scheduleSync);
      window.clearTimeout(timerId);
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, [routeKey]);

  return headerState;
}
