/**
 * Jaitraya TechnoLabs — Unified Bidirectional Scroll & Header Controller
 * Handles:
 * 1. Hysteresis-guarded bidirectional scroll reveal (comes & goes smoothly on scroll)
 * 2. Continuous requestAnimationFrame Hero parallax/depth fade scrub
 * 3. Smooth dynamic stat counters on reveal
 * 4. Unified editorial adaptive header + accessible mobile drawer
 */

(function () {
  'use strict';

  function initBidirectionalReveal() {
    const targets = document.querySelectorAll('.reveal-on-scroll, .scroll-reveal, [data-reveal]');
    if (!targets.length) return;

    let rafPending = false;

    function updateVisibility() {
      const vh = window.innerHeight || document.documentElement.clientHeight;
      const enterBottom = vh * 0.88;
      const exitBottom = vh * 0.94;
      const enterTop = vh * 0.14;
      const exitTop = vh * 0.08;

      for (let i = 0; i < targets.length; i++) {
        const el = targets[i];
        const rect = el.getBoundingClientRect();
        const currentlyVisible =
          el.classList.contains('is-visible') ||
          el.classList.contains('revealed') ||
          el.classList.contains('is-revealed');

        // Tall blocks stay visible while their center spans the viewport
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
    setTimeout(updateVisibility, 120);
  }

  function initHeroScrub() {
    const hero = document.getElementById('hero-section');
    const heroContent = document.getElementById('hero-scrub-content');
    const heroGlow = document.getElementById('hero-ambient-glow');
    const heroRail = hero ? hero.querySelector('.hero-bottom-rail') : null;
    if (!hero || !heroContent) return;

    let scrubPending = false;

    function updateHeroScrub() {
      const rect = hero.getBoundingClientRect();
      const heroH = Math.max(hero.offsetHeight, 480);
      const rawProgress = Math.max(0, Math.min(1, -rect.top / (heroH * 0.78)));

      const opacity = Math.max(0, 1 - rawProgress * 1.15);
      const translateY = rawProgress * 56;
      const scale = 1 - rawProgress * 0.035;

      heroContent.style.opacity = opacity.toFixed(3);
      heroContent.style.transform = `translate3d(0, ${translateY.toFixed(1)}px, 0) scale(${scale.toFixed(4)})`;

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
  }

  function initStatCounters() {
    const counters = document.querySelectorAll('[data-counter-target]');
    if (!counters.length || !('IntersectionObserver' in window)) return;

    function animateCounter(el) {
      if (el.dataset.counted === '1') return;
      el.dataset.counted = '1';
      const target = parseFloat(el.getAttribute('data-counter-target'));
      const decimals = parseInt(el.getAttribute('data-decimals') || '0', 10);
      const prefix = el.getAttribute('data-prefix') || '';
      const suffix = el.getAttribute('data-suffix') || '';
      const duration = 520;
      const startVal = target * 0.82;
      let start = null;

      function step(ts) {
        if (!start) start = ts;
        const p = Math.min((ts - start) / duration, 1);
        const ease = 1 - Math.pow(1 - p, 3);
        const val = startVal + (target - startVal) * ease;
        el.innerHTML = prefix + (decimals > 0 ? val.toFixed(decimals) : Math.round(val)) + suffix;
        if (p < 1) {
          requestAnimationFrame(step);
        } else {
          el.innerHTML = prefix + (decimals > 0 ? target.toFixed(decimals) : target) + suffix;
        }
      }
      requestAnimationFrame(step);
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            animateCounter(entry.target);
          }
        });
      },
      { threshold: 0.25 }
    );

    counters.forEach((c) => observer.observe(c));
  }

  function isDarkSurface(el) {
    if (!el) return false;
    const explicit = el.getAttribute('data-header-theme');
    if (explicit === 'dark') return true;
    if (explicit === 'light') return false;
    const cls = typeof el.className === 'string' ? el.className : '';
    if (/bg-\[#000000\]|bg-\[#02060F\]|\bbg-black\b/.test(cls)) return true;
    if (/bg-white|bg-\[#FFFFFF\]|bg-\[#F8FAFC\]/.test(cls)) return false;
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

  function initHeaderAndDrawer() {
    const header = document.getElementById('site-header');
    if (!header) return;

    const logo = document.getElementById('header-logo');
    const title = document.getElementById('header-brand-title');
    const subtitle = document.getElementById('header-brand-subtitle');
    const links = document.querySelectorAll('.desktop-nav .editorial-nav-link:not(.nav-cta-pill)');
    const contactCta = document.getElementById('header-contact-cta');
    const menuBtn = document.getElementById('mobile-menu-btn');
    const bands = Array.from(document.querySelectorAll('main section, footer'));

    let headerRaf = false;

    function syncHeader() {
      const headerHeight = header.offsetHeight || 80;
      const probeY = Math.round(headerHeight * 0.55);
      let activeBand = null;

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

      header.classList.toggle('scrolled', isScrolled && !isDarkBand);

      if (isDarkBand) {
        header.classList.add('header-on-dark');
        header.style.backgroundColor = isScrolled ? 'rgba(0, 0, 0, 0.86)' : 'rgba(0, 0, 0, 0.65)';
        header.style.backdropFilter = 'blur(16px)';
        header.style.borderBottomColor = 'rgba(255, 255, 255, 0.09)';
        header.style.boxShadow = isScrolled ? '0 4px 20px -6px rgba(0, 0, 0, 0.45)' : 'none';
        if (logo && logo.dataset.darkSrc) logo.src = logo.dataset.darkSrc;
        if (title) title.style.color = '#FFFFFF';
        if (subtitle) subtitle.style.color = '#A3A3A3';
        if (menuBtn) {
          menuBtn.style.color = '#FFFFFF';
          menuBtn.style.borderColor = 'rgba(255, 255, 255, 0.22)';
        }
        links.forEach((link) => {
          const isActive = link.classList.contains('active') || link.classList.contains('active-link');
          link.style.color = isActive ? '#FFFFFF' : '#A3A3A3';
          link.style.backgroundColor = 'transparent';
        });
        if (contactCta) {
          contactCta.style.setProperty('--nav-cta-bg', 'rgba(255, 255, 255, 0.08)');
          contactCta.style.setProperty('--nav-cta-gradient', 'linear-gradient(112deg, #203864 0%, #2C4A82 46%, rgba(255, 255, 255, 0.08) 54%, rgba(255, 255, 255, 0.08) 100%)');
          contactCta.style.setProperty('--nav-cta-color', '#FFFFFF');
          contactCta.style.setProperty('--nav-cta-border', 'rgba(255, 255, 255, 0.22)');
          contactCta.style.setProperty('--nav-cta-hover-bg', '#203864');
          contactCta.style.setProperty('--nav-cta-hover-color', '#FFFFFF');
          contactCta.style.setProperty('--nav-cta-hover-border', 'rgba(255, 255, 255, 0.68)');
          contactCta.style.setProperty('--nav-cta-hover-shadow', '0 10px 24px -8px rgba(32, 56, 100, 0.56)');
          contactCta.style.setProperty('--nav-cta-sheen', 'rgba(255, 255, 255, 0.15)');
          contactCta.style.setProperty('--nav-cta-active-border', '#203864');
          contactCta.style.backgroundColor = '';
          contactCta.style.color = '';
          contactCta.style.border = '';
        }
      } else {
        header.classList.remove('header-on-dark');
        header.style.backgroundColor = 'rgba(255, 255, 255, 0.96)';
        header.style.backdropFilter = 'blur(16px)';
        header.style.borderBottomColor = 'rgba(226, 232, 240, 0.9)';
        header.style.boxShadow = '0 4px 20px -6px rgba(0, 0, 0, 0.06)';
        if (logo && logo.dataset.lightSrc) logo.src = logo.dataset.lightSrc;
        if (title) title.style.color = '#000000';
        if (subtitle) subtitle.style.color = '#64748B';
        if (menuBtn) {
          menuBtn.style.color = '#000000';
          menuBtn.style.borderColor = '#CBD5E1';
        }
        links.forEach((link) => {
          const isActive = link.classList.contains('active') || link.classList.contains('active-link');
          link.style.color = isActive ? '#000000' : '#475569';
          link.style.backgroundColor = 'transparent';
        });
        if (contactCta) {
          contactCta.style.setProperty('--nav-cta-bg', '#02060F');
          contactCta.style.setProperty('--nav-cta-gradient', 'linear-gradient(112deg, #203864 0%, #2C4A82 46%, #02060F 54%, #02060F 100%)');
          contactCta.style.setProperty('--nav-cta-color', '#FFFFFF');
          contactCta.style.setProperty('--nav-cta-border', '#02060F');
          contactCta.style.setProperty('--nav-cta-hover-bg', '#203864');
          contactCta.style.setProperty('--nav-cta-hover-color', '#FFFFFF');
          contactCta.style.setProperty('--nav-cta-hover-border', '#203864');
          contactCta.style.setProperty('--nav-cta-hover-shadow', '0 10px 22px -8px rgba(32, 56, 100, 0.42)');
          contactCta.style.setProperty('--nav-cta-sheen', 'rgba(255, 255, 255, 0.16)');
          contactCta.style.setProperty('--nav-cta-active-border', '#203864');
          contactCta.style.backgroundColor = '';
          contactCta.style.color = '';
          contactCta.style.border = '';
        }
      }
    }

    function scheduleSync() {
      if (!headerRaf) {
        headerRaf = true;
        requestAnimationFrame(() => {
          headerRaf = false;
          syncHeader();
        });
      }
    }

    window.addEventListener('scroll', scheduleSync, { passive: true });
    window.addEventListener('resize', scheduleSync, { passive: true });
    syncHeader();

    // Mobile drawer wiring
    const toggle = document.getElementById('mobile-menu-btn');
    const drawer = document.getElementById('mobile-drawer');
    const overlay = document.getElementById('mobile-drawer-overlay');
    const closeBtn = document.getElementById('drawer-close-btn');

    if (toggle && drawer && overlay && closeBtn) {
      function openMenu() {
        drawer.classList.remove('translate-x-full');
        drawer.classList.add('active');
        overlay.classList.remove('hidden');
        overlay.classList.add('active');
        document.body.style.overflow = 'hidden';
        toggle.setAttribute('aria-expanded', 'true');
      }

      function closeMenu() {
        drawer.classList.add('translate-x-full');
        drawer.classList.remove('active');
        overlay.classList.add('hidden');
        overlay.classList.remove('active');
        document.body.style.overflow = '';
        toggle.setAttribute('aria-expanded', 'false');
      }

      toggle.addEventListener('click', openMenu);
      closeBtn.addEventListener('click', closeMenu);
      overlay.addEventListener('click', closeMenu);
      document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && drawer.classList.contains('active')) {
          closeMenu();
        }
      });
    }
  }

  function initMagneticButtons() {
    if (window.matchMedia && !window.matchMedia('(hover: hover) and (pointer: fine)').matches) return;
    const prefersReducedMotion =
      window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const buttons = document.querySelectorAll(
      '.btn-editorial-light, .btn-editorial-monochrome, .btn-editorial-ink, .btn-editorial-ghost-dark, .btn-editorial-ghost-light, .nav-cta-pill'
    );
    if (!buttons.length) return;

    buttons.forEach((btn) => {
      btn.addEventListener('mousemove', (e) => {
        const rect = btn.getBoundingClientRect();
        const relX = e.clientX - rect.left;
        const relY = e.clientY - rect.top;
        btn.style.setProperty('--btn-mx', `${relX.toFixed(1)}px`);
        btn.style.setProperty('--btn-my', `${relY.toFixed(1)}px`);

        if (!prefersReducedMotion) {
          const magX = ((relX / rect.width) - 0.5) * 5;
          const magY = ((relY / rect.height) - 0.5) * 3.5;
          btn.style.setProperty('--mag-x', `${magX.toFixed(2)}px`);
          btn.style.setProperty('--mag-y', `${magY.toFixed(2)}px`);
        }
      });

      btn.addEventListener('mouseleave', () => {
        btn.style.setProperty('--mag-x', '0px');
        btn.style.setProperty('--mag-y', '0px');
      });
    });
  }

  document.addEventListener('DOMContentLoaded', () => {
    initHeaderAndDrawer();
    initHeroScrub();
    initBidirectionalReveal();
    initStatCounters();
    initMagneticButtons();
  });
})();
