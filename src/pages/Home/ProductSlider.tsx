import { useEffect, useRef, useState, type TouchEvent } from 'react';
import { HOME_DATA } from './homeData';
import { CapsuleButton } from '../../components/CapsuleButton/CapsuleButton';
import { ArrowRightIcon, ArrowUpRightIcon } from '../../components/Icons';

const SLIDE_DURATION_MS = 6200;

export function ProductSlider() {
  const slides = HOME_DATA.slides;
  const [currentIdx, setCurrentIdx] = useState(0);
  const [paused, setPaused] = useState(false);
  const touchStartX = useRef(0);

  useEffect(() => {
    if (paused) return;
    const id = window.setInterval(() => {
      setCurrentIdx((prev) => (prev + 1) % slides.length);
    }, SLIDE_DURATION_MS);
    return () => window.clearInterval(id);
  }, [paused, slides.length, currentIdx]);

  function goToSlide(index: number) {
    const safe = ((index % slides.length) + slides.length) % slides.length;
    setCurrentIdx(safe);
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

  return (
    <div
      id="slider-main-box"
      className="slider-shell reveal-on-scroll reveal-delay-1"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
    >
      <div
        id="slideshow-track"
        className="slideshow-track"
        style={{ transform: `translate3d(-${currentIdx * 100}%, 0, 0)` }}
      >
        {slides.map((slide) => (
          <div key={slide.id} id={`slide-${slide.id}`} className="slide-panel">
            <div>
              <div className="slide-topbar">
                <span className="font-mono-kicker slide-topbar-kicker">{slide.kicker}</span>
                {slide.badgeType === 'link' && slide.badgeHref ? (
                  <a
                    href={slide.badgeHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-mono slide-ext-link"
                  >
                    <span>{slide.badgeLabel}</span>
                    <ArrowUpRightIcon className="slide-ext-icon" />
                  </a>
                ) : (
                  <span className="font-mono-kicker slide-pill-badge">{slide.badgeLabel}</span>
                )}
              </div>

              <div className="slide-identity">
                <img
                  src={slide.icon}
                  alt={slide.title}
                  className={`product-logo-hover slide-icon ${slide.iconBg === 'black' ? 'is-dark-bg' : ''}`}
                />
                <div>
                  <h3 className="slide-title">{slide.title}</h3>
                  <span className="slide-subtitle">{slide.subtitle}</span>
                </div>
              </div>

              <p className="slide-description">{slide.description}</p>

              <div className="slide-metrics-grid">
                {slide.metrics.map((metric, mIdx) => (
                  <div key={metric.label} className={`slide-metric-cell${mIdx > 0 ? ' has-divider' : ''}`}>
                    <div className={`slide-metric-value${metric.accent === 'cobalt' ? ' is-cobalt' : ''}`}>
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
                    <div className="font-mono-kicker slide-metric-label">{metric.label}</div>
                  </div>
                ))}
              </div>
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

              <div className="slide-dots-meta">
                <span className="font-mono-kicker slide-domain-tag">{slide.domainTag}</span>
                <span className="slide-domain-sep">|</span>
                <div className="slide-dots-group" role="tablist" aria-label="Product Slider Dots">
                  {slides.map((dotSlide, dotIdx) => (
                    <button
                      key={dotSlide.id}
                      type="button"
                      onClick={() => goToSlide(dotIdx)}
                      data-slide-index={dotIdx}
                      className={`slide-dot${currentIdx === dotIdx ? ' active' : ''}`}
                      aria-label={`View ${dotSlide.title}`}
                      aria-selected={currentIdx === dotIdx}
                    />
                  ))}
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
