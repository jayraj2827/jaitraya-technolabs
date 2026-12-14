import { useEffect } from 'react';

export function useStatCounters(routeKey: string) {
  useEffect(() => {
    const counters = document.querySelectorAll<HTMLElement>('[data-counter-target]');
    if (!counters.length || !('IntersectionObserver' in window)) return;

    function animateCounter(el: HTMLElement) {
      if (el.dataset.counted === '1') return;
      el.dataset.counted = '1';
      const target = parseFloat(el.getAttribute('data-counter-target') || '0');
      const decimals = parseInt(el.getAttribute('data-decimals') || '0', 10);
      const prefix = el.getAttribute('data-prefix') || '';
      const suffix = el.getAttribute('data-suffix') || '';
      const duration = 520;
      const startVal = target * 0.82;
      let start: number | null = null;

      function step(ts: number) {
        if (!start) start = ts;
        const p = Math.min((ts - start) / duration, 1);
        const ease = 1 - Math.pow(1 - p, 3);
        const val = startVal + (target - startVal) * ease;
        el.innerHTML = `${prefix}${decimals > 0 ? val.toFixed(decimals) : Math.round(val)}${suffix}`;
        if (p < 1) {
          requestAnimationFrame(step);
        } else {
          el.innerHTML = `${prefix}${decimals > 0 ? target.toFixed(decimals) : target}${suffix}`;
        }
      }

      requestAnimationFrame(step);
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            animateCounter(entry.target as HTMLElement);
          }
        });
      },
      { threshold: 0.25 }
    );

    counters.forEach((c) => observer.observe(c));

    return () => observer.disconnect();
  }, [routeKey]);
}
