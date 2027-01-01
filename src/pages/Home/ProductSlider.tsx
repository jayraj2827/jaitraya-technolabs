import { useEffect, useRef, useState, type KeyboardEvent, type TouchEvent } from 'react';
import { HOME_DATA } from './homeData';
import { CapsuleButton } from '../../components/CapsuleButton/CapsuleButton';
import { ArrowRightIcon, ArrowUpRightIcon } from '../../components/Icons';

const SLIDE_DURATION_MS = 7000;

export function ProductSlider() {
  const slides = HOME_DATA.slides;
  const [currentIdx, setCurrentIdx] = useState(0);
  const [paused, setPaused] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);
  const touchStartX = useRef(0);

  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return;
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    setReducedMotion(mq.matches);
    const onChange = (e: MediaQueryListEvent) => setReducedMotion(e.matches);
    mq.addEventListener?.('change', onChange);
    return () => mq.removeEventListener?.('change', onChange);
  }, []);

  useEffect(() => {
    if (paused || reducedMotion) return;
    const id = window.setInterval(() => {
      setCurrentIdx((prev) => (prev + 1) % slides.length);
    }, SLIDE_DURATION_MS);
    return () => window.clearInterval(id);
  }, [paused, reducedMotion, slides.length, currentIdx]);

  function goToSlide(index: number) {
    const safe = ((index % slides.length) + slides.length) % slides.length;
    setCurrentIdx(safe);
  }

  function handleTabKeyDown(e: KeyboardEvent<HTMLButtonElement>, idx: number) {
    if (e.key === 'ArrowRight') {
      e.preventDefault();
      goToSlide(idx + 1);
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault();
      goToSlide(idx - 1);
    } else if (e.key === 'Home') {
      e.preventDefault();
      goToSlide(0);
    } else if (e.key === 'End') {
      e.preventDefault();
      goToSlide(slides.length - 1);
    }
  }

  function handleTouchStart(e: TouchEvent<HTMLDivElement>) {
    touchStartX.current = e.changedTouches[0].screenX;
    setPaused(true);
  }

  function handleTouchEnd(e: TouchEvent<HTMLDivElement>) {
    const endX = e.changedTouches[0].screenX;
    if (touchStartX.current - endX > 50) {
      goToSlide(currentIdx + 1);
    } else if (endX - touchStartX.current > 50) {
      goToSlide(currentIdx - 1);
    }
    setPaused(false);
  }

  const activeSlide = slides[currentIdx];

  return (
    <div
      id="slider-main-box"
      className="slider-shell reveal-on-scroll reveal-delay-1"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocusCapture={() => setPaused(true)}
      onBlurCapture={() => setPaused(false)}
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
    >
      {/* Top Segmented Product Tab Bar */}
      <div className="slider-tabs-bar">
        <div className="slider-tabs-list" role="tablist" aria-label="Flagship Platforms">
          {slides.map((tabSlide, tabIdx) => {
            const isActive = currentIdx === tabIdx;
            return (
              <button
                key={tabSlide.id}
                type="button"
                role="tab"
                id={`tab-${tabSlide.id}`}
                aria-selected={isActive}
                aria-controls={`slide-${tabSlide.id}`}
                tabIndex={isActive ? 0 : -1}
                data-slide-index={tabIdx}
                className={`slider-tab-btn${isActive ? ' active' : ''}`}
                onClick={() => goToSlide(tabIdx)}
                onKeyDown={(e) => handleTabKeyDown(e, tabIdx)}
              >
                <span className="slider-tab-num">{tabSlide.index}</span>
                <span className="slider-tab-copy">
                  <span className="slider-tab-name">
                    <span className="slider-tab-name-mobile">
                      {tabSlide.shortName.replace(' Workstation', '').replace(' AI', '')}
                    </span>
                    <span className="slider-tab-name-desktop">{tabSlide.shortName}</span>
                  </span>
                  <span className={`slider-tab-status is-${tabSlide.statusTone}`}>
                    <span className="slider-status-dot" aria-hidden="true" />
                    {tabSlide.statusLabel}
                  </span>
                </span>
                {isActive && !reducedMotion ? (
                  <span
                    key={`${tabSlide.id}-${currentIdx}`}
                    className={`slider-tab-progress${paused ? ' is-paused' : ''}`}
                    style={{ animationDuration: `${SLIDE_DURATION_MS}ms` }}
                    aria-hidden="true"
                  />
                ) : null}
                {isActive && reducedMotion ? (
                  <span className="slider-tab-progress is-static" aria-hidden="true" />
                ) : null}
              </button>
            );
          })}
        </div>

        <div className="slider-arrows" aria-label="Slider Controls">
          <button
            type="button"
            className="slider-arrow-btn"
            aria-label="Previous platform"
            onClick={() => goToSlide(currentIdx - 1)}
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <polyline points="15 18 9 12 15 6" />
            </svg>
          </button>
          <button
            type="button"
            className="slider-arrow-btn"
            aria-label="Next platform"
            onClick={() => goToSlide(currentIdx + 1)}
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <polyline points="9 18 15 12 9 6" />
            </svg>
          </button>
        </div>
      </div>

      {/* Balanced 2-Column Slide Track */}
      <div
        id="slideshow-track"
        className="slideshow-track"
        style={{ transform: `translate3d(-${currentIdx * 100}%, 0, 0)` }}
      >
        {slides.map((slide, sIdx) => (
          <div
            key={slide.id}
            id={`slide-${slide.id}`}
            role="tabpanel"
            aria-labelledby={`tab-${slide.id}`}
            aria-hidden={currentIdx !== sIdx}
            className="slide-panel"
          >
            <div className="slide-grid">
              {/* Left Content Column (7 cols) */}
              <div className="slide-main-col">
                <div>
                  <div className={`slide-topbar${!slide.kicker ? ' is-right-only' : ''}`}>
                    {slide.kicker ? (
                      <span className={`slide-status-chip is-${slide.statusTone}`}>
                        <span className="slider-status-dot" aria-hidden="true" />
                        {slide.kicker}
                      </span>
                    ) : null}
                    {slide.badgeType === 'link' && slide.badgeHref ? (
                      <a
                        href={slide.badgeHref}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="slide-ext-link"
                      >
                        <span>{slide.badgeLabel}</span>
                        <ArrowUpRightIcon className="slide-ext-icon" />
                      </a>
                    ) : (
                      <span className="slide-domain-pill">{slide.domainTag}</span>
                    )}
                  </div>

                  <div className="slide-identity">
                    <div className={`slide-icon-tile${slide.iconBg === 'black' ? ' is-dark-bg' : ''}`}>
                      <img src={slide.icon} alt={`${slide.shortName} Logo`} />
                    </div>
                    <div>
                      <h3 className="slide-title">
                        {slide.title}
                        {slide.titleAccent ? (
                          <>
                            {' '}
                            <span className={slide.id === 'mulyankan' ? 'slide-accent-mulyankan' : undefined}>
                              {slide.titleAccent}
                            </span>
                          </>
                        ) : null}
                      </h3>
                      <span className="slide-subtitle">{slide.subtitle}</span>
                    </div>
                  </div>

                  <p className="slide-description">{slide.description}</p>
                </div>

                <div className="slide-footer-bar">
                  <div className="slide-cta-row">
                    <CapsuleButton
                      variant="ink"
                      size="sm"
                      href={slide.primaryCta.href}
                      to={slide.primaryCta.to}
                      external={slide.primaryCta.external}
                    >
                      <span>{slide.primaryCta.label}</span>
                      {slide.primaryCta.external ? <ArrowUpRightIcon /> : <ArrowRightIcon />}
                    </CapsuleButton>

                    <CapsuleButton
                      variant="ghost-light"
                      size="sm"
                      to={slide.secondaryCta.to}
                      scrollTo={slide.secondaryCta.scrollTo}
                    >
                      <span>{slide.secondaryCta.label}</span>
                      <ArrowRightIcon />
                    </CapsuleButton>
                  </div>
                </div>
              </div>

              {/* Right Structured Highlights Ledger (5 cols) */}
              <div className="slide-ledger-col" aria-label={`${slide.shortName} Highlights`}>
                {slide.metrics.map((metric) => (
                  <div key={metric.label} className="slide-ledger-row">
                    <div className="slide-ledger-value">
                      {metric.staticText ? (
                        metric.staticText
                      ) : (
                        <span
                          data-counter-target={metric.target}
                          data-decimals={metric.decimals}
                          data-prefix={metric.prefix || ''}
                          data-suffix={metric.suffix || ''}
                        >
                          {metric.prefix || ''}
                          {metric.decimals && metric.decimals > 0 && metric.target !== undefined
                            ? metric.target.toFixed(metric.decimals)
                            : metric.target}
                          {metric.suffix || ''}
                        </span>
                      )}
                    </div>
                    <div className="slide-ledger-label">{metric.label}</div>
                    <div className="slide-ledger-sub">{metric.sublabel}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Subtle mobile bottom status indicator */}
      <div className="slider-mobile-meta">
        <span className="slider-mobile-counter">
          {activeSlide.index} / {String(slides.length).padStart(2, '0')} &middot; {activeSlide.domainTag}
        </span>
        <div className="slide-dots-group">
          {slides.map((dotSlide, dotIdx) => (
            <button
              key={dotSlide.id}
              type="button"
              onClick={() => goToSlide(dotIdx)}
              className={`slide-dot${currentIdx === dotIdx ? ' active' : ''}`}
              aria-label={`View ${dotSlide.shortName}`}
              aria-pressed={currentIdx === dotIdx}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
