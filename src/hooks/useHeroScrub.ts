import { useEffect } from 'react';

export function useHeroScrub(routeKey: string) {
  useEffect(() => {
    const hero = document.getElementById('hero-section');
    const heroContent = document.getElementById('hero-scrub-content');
    const heroGlow = document.getElementById('hero-ambient-glow');
    const heroRail = hero ? hero.querySelector<HTMLElement>('.hero-bottom-rail') : null;
    if (!hero || !heroContent) return;

    const elHero = hero;
    const elContent = heroContent;

    const prefersReducedMotion =
      window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    let scrubPending = false;

    function updateHeroScrub() {
      const rect = elHero.getBoundingClientRect();
      const heroH = Math.max(elHero.offsetHeight, 480);
      const rawProgress = Math.max(0, Math.min(1, -rect.top / (heroH * 0.78)));

      const opacity = Math.max(0, 1 - rawProgress * 1.15);
      const translateY = rawProgress * 56;
      const scale = 1 - rawProgress * 0.035;

      elContent.style.opacity = opacity.toFixed(3);
      elContent.style.transform = `translate3d(0, ${translateY.toFixed(1)}px, 0) scale(${scale.toFixed(4)})`;

      if (heroRail) {
        heroRail.style.opacity = Math.max(0, 1 - rawProgress * 1.65).toFixed(3);
      }

      if (heroGlow) {
        const glowScale = 1 + rawProgress * 0.22;
        const glowOpacity = Math.max(0.08, 1 - rawProgress * 0.9);
        heroGlow.style.opacity = glowOpacity.toFixed(3);
        heroGlow.style.transform = `translate3d(-50%, -50%, 0) scale(${glowScale.toFixed(3)})`;
      }
    }

    function scheduleScrub() {
      if (!scrubPending) {
        scrubPending = true;
        requestAnimationFrame(() => {
          scrubPending = false;
          updateHeroScrub();
        });
      }
    }

    window.addEventListener('scroll', scheduleScrub, { passive: true });
    window.addEventListener('resize', scheduleScrub, { passive: true });
    updateHeroScrub();

    return () => {
      window.removeEventListener('scroll', scheduleScrub);
      window.removeEventListener('resize', scheduleScrub);
    };
  }, [routeKey]);
}
