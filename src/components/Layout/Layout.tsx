import { useEffect, useLayoutEffect, type ReactNode } from 'react';
import { useLocation } from 'react-router-dom';
import { Navbar } from '../Navbar/Navbar';
import { Footer } from '../Footer/Footer';
import { useAdaptiveHeader } from '../../hooks/useAdaptiveHeader';
import { useScrollReveal } from '../../hooks/useScrollReveal';
import { useStatCounters } from '../../hooks/useStatCounters';
import { scrollToSection } from '../../utils/scroll';
import './Layout.css';

export interface LayoutProps {
  children: ReactNode;
}

const useIsomorphicLayoutEffect = typeof window !== 'undefined' ? useLayoutEffect : useEffect;

export function Layout({ children }: LayoutProps) {
  const { pathname, hash, key: navKey, state } = useLocation();
  const scrollTarget = (state as { scrollTo?: string } | null)?.scrollTo || '';
  const routeKey = `${pathname}${hash}`;
  const { isDarkBand, isScrolled } = useAdaptiveHeader(routeKey);

  useIsomorphicLayoutEffect(() => {
    const root = document.documentElement;
    const prev = root.style.scrollBehavior;
    root.style.scrollBehavior = 'auto';
    window.scrollTo(0, 0);
    root.style.scrollBehavior = prev;
  }, [pathname]);

  useEffect(() => {
    const id = scrollTarget || (hash ? hash.replace('#', '') : '');
    if (!id) {
      const root = document.documentElement;
      const prev = root.style.scrollBehavior;
      root.style.scrollBehavior = 'auto';
      window.scrollTo(0, 0);
      root.style.scrollBehavior = prev;
      return;
    }
    const timer = window.setTimeout(() => {
      scrollToSection(id);
    }, 60);
    return () => window.clearTimeout(timer);
  }, [pathname, hash, navKey, scrollTarget]);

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
