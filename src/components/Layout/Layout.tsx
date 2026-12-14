import { useEffect, useLayoutEffect, type ReactNode } from 'react';
import { useLocation } from 'react-router-dom';
import { Navbar } from '../Navbar/Navbar';
import { Footer } from '../Footer/Footer';
import { useAdaptiveHeader } from '../../hooks/useAdaptiveHeader';
import { useScrollReveal } from '../../hooks/useScrollReveal';
import { useStatCounters } from '../../hooks/useStatCounters';
import './Layout.css';

export interface LayoutProps {
  children: ReactNode;
}

const useIsomorphicLayoutEffect = typeof window !== 'undefined' ? useLayoutEffect : useEffect;

export function Layout({ children }: LayoutProps) {
  const { pathname, hash } = useLocation();
  const routeKey = `${pathname}${hash}`;
  const { isDarkBand, isScrolled } = useAdaptiveHeader(routeKey);

  useIsomorphicLayoutEffect(() => {
    if (!hash) {
      window.scrollTo({ top: 0, behavior: 'auto' });
    }
  }, [pathname, hash]);

  useEffect(() => {
    if (hash) {
      const id = hash.replace('#', '');
      const timer = window.setTimeout(() => {
        const target = document.getElementById(id);
        if (target) {
          target.scrollIntoView({ behavior: 'smooth' });
        }
      }, 60);
      return () => window.clearTimeout(timer);
    }
  }, [pathname, hash]);

  useScrollReveal(routeKey);
  useStatCounters(routeKey);

  return (
    <div className="jt-shell">
      <Navbar isDarkBand={isDarkBand} isScrolled={isScrolled} />
      <main key={pathname} id="main-content" className="jt-main">
        {children}
      </main>
      <Footer />
    </div>
  );
}
