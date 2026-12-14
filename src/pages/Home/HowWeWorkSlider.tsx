import { useEffect, useState } from 'react';
import { HOME_DATA } from './homeData';

const WORK_DURATION_MS = 5200;

export function HowWeWorkSlider() {
  const steps = HOME_DATA.howWeWork.steps;
  const [activeIdx, setActiveIdx] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused) return;
    const id = window.setInterval(() => {
      setActiveIdx((prev) => (prev + 1) % steps.length);
    }, WORK_DURATION_MS);
    return () => window.clearInterval(id);
  }, [paused, steps.length, activeIdx]);

  function goTo(index: number) {
    setActiveIdx(((index % steps.length) + steps.length) % steps.length);
  }

  const step = steps[activeIdx];

  return (
    <div
      className="work-carousel-shell reveal-on-scroll"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <button
        type="button"
        className="work-arrow-btn is-prev"
        onClick={() => goTo(activeIdx - 1)}
        aria-label="Previous step"
      >
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M15 18l-6-6 6-6" />
        </svg>
      </button>

      <div key={step.num} className="work-slide-stage" aria-live="polite">
        <div className="work-stage-num">{step.num}</div>
        <span className="font-mono-kicker work-stage-kicker">{step.kicker}</span>
        <h3 className="work-stage-title">{step.title}</h3>
        <p className="work-stage-desc">{step.description}</p>
      </div>

      <button
        type="button"
        className="work-arrow-btn is-next"
        onClick={() => goTo(activeIdx + 1)}
        aria-label="Next step"
      >
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M9 18l6-6-6-6" />
        </svg>
      </button>

      <div className="work-dots-bar" role="tablist" aria-label="How We Work Steps">
        {steps.map((s, idx) => (
          <button
            key={s.num}
            type="button"
            className={`work-dot${activeIdx === idx ? ' active' : ''}`}
            onClick={() => goTo(idx)}
            aria-label={`Step ${s.num}: ${s.title}`}
            aria-selected={activeIdx === idx}
          />
        ))}
      </div>
    </div>
  );
}
