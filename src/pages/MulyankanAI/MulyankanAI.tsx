import { useRef, useState, type PointerEvent } from 'react';
import { SITE } from '../../data/site';
import { usePageMeta } from '../../hooks/usePageMeta';
import { HeroStage } from '../../components/HeroStage/HeroStage';
import { CapsuleButton } from '../../components/CapsuleButton/CapsuleButton';
import { ArrowRightIcon, ArrowUpRightIcon } from '../../components/Icons';
import { evaluatePlaygroundState, MULYANKAN_DATA, type RigorMode } from './mulyankanData';
import './MulyankanAI.css';

export function MulyankanAI() {
  usePageMeta(MULYANKAN_DATA.meta);

  const [sliderPos, setSliderPos] = useState(50);
  const draggingRef = useRef(false);
  const containerRef = useRef<HTMLDivElement | null>(null);

  const [rigor, setRigor] = useState<RigorMode>('balanced');
  const [tolerance, setTolerance] = useState(85);
  const [overrideActive, setOverrideActive] = useState(false);

  const playground = evaluatePlaygroundState(rigor, tolerance, overrideActive);

  function updateFromPointer(clientX: number) {
    const el = containerRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const pct = ((clientX - rect.left) / rect.width) * 100;
    setSliderPos(Math.max(0, Math.min(100, pct)));
  }

  function handlePointerDown(e: PointerEvent<HTMLDivElement>) {
    draggingRef.current = true;
    updateFromPointer(e.clientX);
  }

  function handlePointerMove(e: PointerEvent<HTMLDivElement>) {
    if (!draggingRef.current) return;
    updateFromPointer(e.clientX);
  }

  function handlePointerEnd() {
    draggingRef.current = false;
  }

  return (
    <>
      <HeroStage
        routeKey="/mulyankan-ai"
        eyebrow={MULYANKAN_DATA.hero.eyebrow}
        titleLead={MULYANKAN_DATA.hero.titleLead}
        titleMuted={MULYANKAN_DATA.hero.titleMuted}
        subtitle={MULYANKAN_DATA.hero.subtitle}
        railLabel={MULYANKAN_DATA.hero.railLabel}
        railLinks={MULYANKAN_DATA.hero.railLinks}
        railRightText={MULYANKAN_DATA.hero.railRightText}
        actions={
          <>
            <CapsuleButton variant="light" href={SITE.mulyankanUrl} external>
              <span>Visit Portal ({SITE.mulyankanDisplayHost})</span>
              <ArrowUpRightIcon />
            </CapsuleButton>
            <CapsuleButton variant="ghost-dark" to="/contact?product=mulyankan">
              <span>Request Institutional Pilot</span>
            </CapsuleButton>
          </>
        }
      />

      {/* Institutional Bottlenecks */}
      <section className="jt-section surface-slate" data-header-theme="light">
        <div className="jt-container">
          <div className="reveal-on-scroll" style={{ maxWidth: '42rem', marginBottom: '2.75rem' }}>
            <span className="font-mono-kicker jt-kicker">Why We Built It</span>
            <h2 className="jt-heading-xl">Solving Manual Examination Bottlenecks</h2>
            <p className="jt-lead">
              Evaluating thousands of handwritten answer booklets manually slows down results and strains faculty time.
            </p>
          </div>

          <div className="mulyankan-grid-3">
            {MULYANKAN_DATA.bottlenecks.map((item) => (
              <div key={item.title} className="mulyankan-card reveal-on-scroll">
                <h3 className="jt-heading-md">{item.title}</h3>
                <p className="jt-lead" style={{ fontSize: '0.9rem' }}>
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4-Stage Workflow */}
      <section className="jt-section surface-paper" data-header-theme="light">
        <div className="jt-container">
          <div className="reveal-on-scroll" style={{ maxWidth: '42rem', marginBottom: '2.75rem' }}>
            <span className="font-mono-kicker jt-kicker">Workflow</span>
            <h2 className="jt-heading-xl">The 4-Stage Evaluation Process</h2>
            <p className="jt-lead">
              How examination scripts move through Mulyankan AI from paper upload to verified faculty approval.
            </p>
          </div>

          <div className="mulyankan-grid-4">
            {MULYANKAN_DATA.workflowStages.map((stage) => (
              <div key={stage.num} className="mulyankan-card reveal-on-scroll">
                <div className="font-mono-kicker workflow-num">{stage.num}</div>
                <h3 className="jt-heading-md">{stage.title}</h3>
                <p className="jt-lead" style={{ fontSize: '0.88rem' }}>
                  {stage.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Interactive Before/After OCR Showcase */}
      <section id="showcase" className="jt-section surface-slate" data-header-theme="light">
        <div className="jt-container">
          <div className="reveal-on-scroll" style={{ maxWidth: '44rem', marginBottom: '2.5rem' }}>
            <span className="font-mono-kicker jt-kicker">Interactive Demonstration</span>
            <h2 className="jt-heading-xl">Before vs After: OCR &amp; Step Breakdown</h2>
            <p className="jt-lead">
              Drag the slider or pick a view preset to compare raw student handwriting against Mulyankan AI segmentation and faculty moderation.
            </p>
          </div>

          <div className="exam-showcase-frame reveal-on-scroll">
            <div className="exam-showcase-topbar">
              <div className="window-dots">
                <span className="window-dot dot-red" />
                <span className="window-dot dot-yellow" />
                <span className="window-dot dot-green" />
              </div>
              <div className="exam-showcase-meta">{SITE.mulyankanDisplayHost} / vision-ocr-evaluation</div>
              <span className="jt-badge jt-badge-active">
                <span className="jt-badge-dot" />
                Live Preview
              </span>
            </div>

            <div
              ref={containerRef}
              className="exam-slider-container"
              onPointerDown={handlePointerDown}
              onPointerMove={handlePointerMove}
              onPointerUp={handlePointerEnd}
              onPointerCancel={handlePointerEnd}
            >
              <div className="exam-pane-raw">
                <div className="paper-header">
                  <span>Subject: Algorithms &amp; Complexity Analysis</span>
                  <span>Booklet ID: 2026-ENG-4091</span>
                </div>
                <div className="script-q-title">
                  Q3. Solve recurrence T(n) = 2T(n/2) + &Theta;(n)
                </div>
                <div className="math-block">
                  <strong>Step 1:</strong> Compare with T(n) = aT(n/b) + f(n). Here a = 2, b = 2, n^(log_2 2) = n.
                </div>
                <div className="math-block">
                  <strong>Step 2:</strong> Given f(n) = &Theta;(n). Falls into Case 2 of Master Theorem.
                </div>
                <div className="math-block">
                  <strong>Step 3:</strong> Recursion tree depth = log_2 n, total cost = &Theta;(n log n).
                </div>
                <div className="student-note">Ans: T(n) = &Theta;(n log n)</div>
              </div>

              <div className="exam-pane-ai" style={{ clipPath: `inset(0 0 0 ${sliderPos}%)` }}>
                <div className="ai-header">
                  <div className="ai-header-brand">
                    <img src={SITE.logos.mulyankanIcon} alt="Mulyankan AI" />
                    <div>
                      <div style={{ fontSize: '0.85rem', fontWeight: 700 }}>Mulyankan AI Neural Engine</div>
                      <div style={{ fontSize: '0.7rem', color: 'var(--jt-ink-subtle)' }}>
                        Vision OCR &middot; Rubric Step Matching
                      </div>
                    </div>
                  </div>
                  <span className="jt-badge jt-badge-active">99.4% OCR Confidence</span>
                </div>

                <div className="ai-segment-box">
                  <div className="ai-segment-meta">
                    <span>SEGMENT 1 &middot; RECURRENCE IDENTIFICATION</span>
                    <span className="ai-step-score">2.0 / 2.0</span>
                  </div>
                  <code className="ai-ocr-code">T(n) = 2T(n/2) + &Theta;(n) &rArr; a=2, b=2, n^1</code>
                  <div className="ai-confidence-note">Matched against master marking scheme</div>
                </div>

                <div className="ai-segment-box">
                  <div className="ai-segment-meta">
                    <span>SEGMENT 2 &middot; MASTER THEOREM CASE 2</span>
                    <span className="ai-step-score">1.5 / 1.5</span>
                  </div>
                  <code className="ai-ocr-code">f(n) = &Theta;(n^(log_b a)) &rArr; Case 2 verified</code>
                </div>

                <div className="ai-segment-box">
                  <div className="ai-segment-meta">
                    <span>SEGMENT 3 &middot; RECURSION TREE PROOF</span>
                    <span className="ai-step-score">1.5 / 1.5</span>
                  </div>
                  <code className="ai-ocr-code">Depth = log_2 n &rArr; Cost = &Theta;(n log n)</code>
                </div>

                <div className="ai-stamp-row">
                  <div className="faculty-stamp">FACULTY MODERATION APPROVED &middot; Dr. A. Verma</div>
                  <div style={{ fontFamily: 'var(--jt-font-mono)', fontWeight: 800, color: 'var(--jt-success)' }}>
                    TOTAL: 5.0 / 5.0
                  </div>
                </div>
              </div>

              <div className="exam-slider-handle" style={{ left: `${sliderPos}%` }}>
                <div className="exam-slider-button" aria-hidden="true">
                  &harr;
                </div>
              </div>
            </div>

            <div className="exam-preset-bar">
              <span style={{ fontSize: '0.8rem', color: 'var(--jt-ink-subtle)' }}>Compare View:</span>
              <div className="preset-buttons">
                <button
                  type="button"
                  className={`preset-btn${sliderPos >= 95 ? ' active' : ''}`}
                  onClick={() => setSliderPos(100)}
                >
                  Raw Answer Sheet
                </button>
                <button
                  type="button"
                  className={`preset-btn${sliderPos > 15 && sliderPos < 85 ? ' active' : ''}`}
                  onClick={() => setSliderPos(50)}
                >
                  50 / 50 Comparison
                </button>
                <button
                  type="button"
                  className={`preset-btn${sliderPos <= 5 ? ' active' : ''}`}
                  onClick={() => setSliderPos(0)}
                >
                  AI Neural Evaluated
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Interactive Rigor Playground */}
      <section id="evaluation-playground" className="jt-section surface-paper" data-header-theme="light">
        <div className="jt-container">
          <div className="reveal-on-scroll" style={{ maxWidth: '42rem', marginBottom: '2.5rem' }}>
            <span className="font-mono-kicker jt-kicker">Interactive Sandbox</span>
            <h2 className="jt-heading-xl">Adjust Evaluation Strictness in Real Time</h2>
            <p className="jt-lead">
              Explore how Mulyankan AI adapts scoring rules across university marking standards while keeping educator overrides transparent.
            </p>
          </div>

          <div className="playground-card reveal-on-scroll">
            <div className="playground-head">
              <div className="playground-brand">
                <img src={SITE.logos.mulyankanIcon} alt="Mulyankan AI" />
                <span>Mulyankan AI Evaluation Sandbox</span>
              </div>
              <span className="jt-badge jt-badge-active">
                <span className="jt-badge-dot" />
                Interactive Demo
              </span>
            </div>

            <div className="playground-body">
              <div>
                <div className="font-mono-kicker" style={{ color: 'var(--jt-ink-subtle)', marginBottom: '0.75rem' }}>
                  1. Select Evaluation Rigor Mode
                </div>
                <div className="rigor-toggle-group">
                  {(['balanced', 'strict', 'lenient'] as RigorMode[]).map((mode) => (
                    <button
                      key={mode}
                      type="button"
                      className={`rigor-btn${rigor === mode ? ' active' : ''}`}
                      onClick={() => setRigor(mode)}
                    >
                      {mode === 'balanced' ? 'Balanced' : mode === 'strict' ? 'Strict (STEM)' : 'Lenient (Formative)'}
                    </button>
                  ))}
                </div>

                <div style={{ marginBottom: '1.5rem' }}>
                  <div className="tolerance-row">
                    <span>Semantic Matching Tolerance</span>
                    <span className="font-mono" style={{ color: 'var(--jt-cobalt)' }}>
                      {tolerance}%
                    </span>
                  </div>
                  <input
                    type="range"
                    min={70}
                    max={98}
                    value={tolerance}
                    onChange={(e) => setTolerance(Number(e.target.value))}
                    className="range-input"
                    aria-label="Semantic Matching Tolerance Slider"
                  />
                </div>

                <CapsuleButton
                  variant="ghost-light"
                  size="sm"
                  fullWidth
                  onClick={() => setOverrideActive((prev) => !prev)}
                >
                  <span>
                    {overrideActive ? 'Reset Faculty Override' : 'Simulate Faculty Override (+0.5)'}
                  </span>
                </CapsuleButton>
              </div>

              <div>
                <div className="score-display-card">
                  <div className="score-hero-num">{playground.scoreText}</div>
                  <div className="score-mode-sub">{playground.modeLabel}</div>
                </div>

                <div className="rubric-step-row">
                  <span>Step 1: Recurrence Base Case &amp; Formulation</span>
                  <span className="rubric-score-pill">{playground.step1}</span>
                </div>
                <div className="rubric-step-row">
                  <span>Step 2: Recursive Tree Expansion &amp; Cost</span>
                  <span className="rubric-score-pill">{playground.step2}</span>
                </div>
                <div className="rubric-step-row">
                  <span>Step 3: Master Theorem Complexity Proof</span>
                  <span className="rubric-score-pill">{playground.step3}</span>
                </div>

                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '0.75rem', paddingTop: '0.75rem' }}>
                  <span className={`jt-badge${playground.isWarning ? '' : ' jt-badge-active'}`}>
                    {playground.auditText}
                  </span>
                  <CapsuleButton variant="ink" size="sm" href={SITE.mulyankanUrl} external>
                    <span>Visit {SITE.mulyankanDisplayHost}</span>
                    <ArrowUpRightIcon />
                  </CapsuleButton>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 10 Core Capabilities */}
      <section className="jt-section surface-slate" data-header-theme="light">
        <div className="jt-container">
          <div className="reveal-on-scroll" style={{ maxWidth: '42rem', marginBottom: '2.75rem' }}>
            <span className="font-mono-kicker jt-kicker">Platform Features</span>
            <h2 className="jt-heading-xl">10 Core Assessment Capabilities</h2>
          </div>

          <div className="mulyankan-grid-2">
            {MULYANKAN_DATA.features.map((feat) => (
              <div key={feat.num} className="capability-card reveal-on-scroll">
                <div className="font-mono-kicker" style={{ color: 'var(--jt-cobalt)', marginBottom: '0.4rem' }}>
                  {feat.num}
                </div>
                <h3 className="jt-heading-md">{feat.title}</h3>
                <p className="jt-lead" style={{ fontSize: '0.88rem' }}>
                  {feat.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Segments + Bottom CTA */}
      <section className="jt-section surface-paper" data-header-theme="light">
        <div className="jt-container">
          <div className="reveal-on-scroll" style={{ maxWidth: '42rem', marginBottom: '2.5rem' }}>
            <span className="font-mono-kicker jt-kicker">Who We Serve</span>
            <h2 className="jt-heading-xl">Built for Higher Education &amp; Academies</h2>
          </div>

          <div className="mulyankan-grid-4">
            {MULYANKAN_DATA.segments.map((seg) => (
              <div key={seg.title} className="mulyankan-card reveal-on-scroll">
                <h3 className="jt-heading-md">{seg.title}</h3>
                <p className="jt-lead" style={{ fontSize: '0.88rem' }}>
                  {seg.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="jt-section-compact surface-oled" data-header-theme="dark">
        <div className="jt-container-narrow jt-cta-band reveal-on-scroll">
          <span className="font-mono-kicker jt-kicker">Campus Pilot</span>
          <h2 className="jt-heading-xl">Schedule an Institutional Demonstration</h2>
          <div className="jt-cta-actions">
            <CapsuleButton variant="light" to="/contact?product=mulyankan">
              <span>Request Demonstration</span>
              <ArrowRightIcon />
            </CapsuleButton>
            <CapsuleButton variant="ghost-dark" href={SITE.mulyankanUrl} external>
              <span>Visit {SITE.mulyankanDisplayHost}</span>
              <ArrowUpRightIcon />
            </CapsuleButton>
          </div>
        </div>
      </section>
    </>
  );
}
