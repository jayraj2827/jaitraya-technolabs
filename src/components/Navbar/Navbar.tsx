import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { SITE } from '../../data/site';
import { CapsuleButton } from '../CapsuleButton/CapsuleButton';
import { ArrowRightIcon } from '../Icons';
import './Navbar.css';

export interface NavbarProps {
  isDarkBand?: boolean;
  isScrolled?: boolean;
}

function isRouteActive(pathname: string, linkTo: string): boolean {
  if (linkTo === '/') return pathname === '/';
  if (linkTo === '/products') {
    return pathname === '/products' || pathname === '/mulyankan-ai' || pathname === '/mira';
  }
  return pathname === linkTo;
}

export function Navbar({ isDarkBand = true, isScrolled = false }: NavbarProps) {
  const { pathname } = useLocation();
  const [drawerOpen, setDrawerOpen] = useState(false);

  useEffect(() => {
    setDrawerOpen(false);
  }, [pathname]);

  useEffect(() => {
    document.body.style.overflow = drawerOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [drawerOpen]);

  useEffect(() => {
    function handleKeyDown(e: KeyboardEvent) {
      if (e.key === 'Escape' && drawerOpen) {
        setDrawerOpen(false);
      }
    }
    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [drawerOpen]);

  const headerClass = [
    'site-header',
    isDarkBand ? 'header-on-dark' : 'header-on-light',
    isScrolled ? 'scrolled' : ''
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <>
      <header id="site-header" className={headerClass}>
        <div className="header-inner">
          <Link to="/" className="brand-link" aria-label={`${SITE.shortName} Homepage`}>
            <img
              id="header-logo"
              src={isDarkBand ? SITE.logos.headerDark : SITE.logos.headerLight}
              alt={`${SITE.shortName} Logo`}
              className="brand-logo-img"
            />
            <div className="brand-wordmark">
              <span id="header-brand-title" className="brand-title">
                {SITE.brandName}
              </span>
              <span id="header-brand-subtitle" className="brand-subtitle">
                {SITE.tagline}
              </span>
            </div>
          </Link>

          <nav id="header-nav" className="desktop-nav" aria-label="Main Navigation">
            {SITE.navLinks.map((item) => {
              const active = isRouteActive(pathname, item.to);
              return (
                <Link
                  key={item.to}
                  to={item.to}
                  className={`editorial-nav-link nav-capsule-link${active ? ' active active-link' : ''}`}
                >
                  {item.label}
                </Link>
              );
            })}

            <CapsuleButton
              id="header-contact-cta"
              variant="nav-cta"
              to={SITE.ctaLink.to}
              className={pathname === SITE.ctaLink.to ? 'active' : ''}
            >
              <span>{SITE.ctaLink.label}</span>
              <ArrowRightIcon />
            </CapsuleButton>
          </nav>

          <div className="mobile-toggle-wrap">
            <button
              id="mobile-menu-btn"
              type="button"
              className="mobile-toggle"
              aria-label="Toggle Navigation Menu"
              aria-expanded={drawerOpen}
              onClick={() => setDrawerOpen(true)}
            >
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.8" d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            </button>
          </div>
        </div>
      </header>

      <div
        id="mobile-drawer-overlay"
        className={`mobile-drawer-overlay${drawerOpen ? ' active' : ''}`}
        onClick={() => setDrawerOpen(false)}
        aria-hidden={!drawerOpen}
      />

      <aside
        id="mobile-drawer"
        className={`mobile-drawer${drawerOpen ? ' active' : ''}`}
        aria-label="Mobile Navigation Drawer"
        aria-hidden={!drawerOpen}
      >
        <div>
          <div className="drawer-header">
            <div className="drawer-brand">
              <img src={SITE.logos.headerDark} alt={`${SITE.shortName} Logo`} />
              <span className="drawer-brand-text">{SITE.brandName}</span>
            </div>
            <button
              id="drawer-close-btn"
              type="button"
              className="drawer-close"
              aria-label="Close Navigation"
              onClick={() => setDrawerOpen(false)}
            >
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.8" d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>

          <nav className="drawer-nav" aria-label="Mobile Navigation">
            {[...SITE.navLinks, SITE.ctaLink].map((item) => {
              const active = isRouteActive(pathname, item.to);
              return (
                <Link
                  key={item.to}
                  to={item.to}
                  className={`drawer-link${active ? ' active' : ''}`}
                  onClick={() => setDrawerOpen(false)}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>
        </div>

        <div className="drawer-footer">
          <CapsuleButton
            variant="light"
            size="sm"
            fullWidth
            to={SITE.ctaLink.to}
            onClick={() => setDrawerOpen(false)}
          >
            <span>{SITE.ctaLink.label}</span>
          </CapsuleButton>
        </div>
      </aside>
    </>
  );
}
