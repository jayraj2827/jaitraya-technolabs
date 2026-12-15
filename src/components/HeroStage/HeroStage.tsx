import { Fragment, type ReactNode } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useHeroScrub } from '../../hooks/useHeroScrub';
import { scrollToSection } from '../../utils/scroll';
import { ArrowDownIcon } from '../Icons';
import './HeroStage.css';

export interface HeroRailLink {
  label: string;
  to?: string;
  scrollTo?: string;
  href?: string;
}

export interface HeroStageProps {
  routeKey?: string;
  eyebrow?: string;
  titleLead: string;
  titleMuted?: string;
  subtitle?: string;
  actions?: ReactNode;
  railLabel?: string;
  railLinks?: HeroRailLink[];
  railCenterLabel?: string;
  railRightText?: string;
}

export function HeroStage({
  routeKey = '/',
  eyebrow,
  titleLead,
  titleMuted,
  subtitle,
  actions,
  railLabel,
  railLinks = [],
  railCenterLabel = 'Scroll',
  railRightText
}: HeroStageProps) {
  const { pathname, hash, key: navKey } = useLocation();
  const heroKey = hash ? `${pathname}:${routeKey}` : `${pathname}:${routeKey}:${navKey}`;
  useHeroScrub(heroKey);

  return (
    <section key={heroKey} id="hero-section" className="hero-stage surface-oled" data-header-theme="dark">
      <div className="hero-stage-rim" aria-hidden="true" />
      <div id="hero-ambient-glow" className="hero-ambient-glow" aria-hidden="true" />

      <div id="hero-scrub-content" className="hero-scrub-content">
        {eyebrow ? (
          <div className="hero-enter-1 hero-kicker-wrap">
            <span className="hero-kicker-pill">
              <span className="hero-kicker-dot" aria-hidden="true" />
              <span className="font-mono-kicker hero-kicker-text">{eyebrow}</span>
            </span>
          </div>
        ) : null}

        <h1 className="hero-display-title">
          <span className="hero-title-row hero-enter-title-1">{titleLead}</span>
          {titleMuted ? (
            <span className="hero-title-row hero-display-muted hero-enter-title-2">{titleMuted}</span>
          ) : null}
        </h1>

        {subtitle ? <p className="hero-enter-3 hero-subtitle-copy">{subtitle}</p> : null}

        {actions ? <div className="hero-enter-4 hero-actions-row">{actions}</div> : null}
      </div>

      <div className="hero-bottom-rail hero-enter-5">
        <div className="hero-rail-left">
          {railLabel ? <span className="font-mono-kicker hero-rail-label">{railLabel}</span> : null}
          {railLinks.map((item, idx) => (
            <Fragment key={item.label}>
              {idx > 0 ? (
                <span className="hero-rail-sep" aria-hidden="true">
                  &middot;
                </span>
              ) : null}
              {item.to ? (
                <Link
                  to={item.to}
                  state={item.scrollTo ? { scrollTo: item.scrollTo } : undefined}
                  className="hero-rail-link"
                >
                  {item.label}
                </Link>
              ) : item.scrollTo ? (
                <button
                  type="button"
                  onClick={() => scrollToSection(item.scrollTo!)}
                  className="hero-rail-link hero-rail-btn"
                >
                  {item.label}
                </button>
              ) : item.href ? (
                <a href={item.href} className="hero-rail-link">
                  {item.label}
                </a>
              ) : (
                <span className="hero-rail-link">{item.label}</span>
              )}
            </Fragment>
          ))}
        </div>

        <div className="hero-rail-center">
          <span className="font-mono-kicker">{railCenterLabel}</span>
          {railCenterLabel === 'Scroll' ? <ArrowDownIcon /> : null}
        </div>

        <div className="hero-rail-right">
          {railRightText ? <span className="font-mono-kicker">{railRightText}</span> : null}
        </div>
      </div>
    </section>
  );
}
