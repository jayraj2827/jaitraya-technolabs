import { useEffect, useState } from 'react';
import { usePageMeta } from '../../hooks/usePageMeta';
import { HeroStage } from '../../components/HeroStage/HeroStage';
import { CapsuleButton } from '../../components/CapsuleButton/CapsuleButton';
import { ArrowDownIcon, ArrowRightIcon } from '../../components/Icons';
import { MIRA_DATA, MIRA_SAMPLES, type MiraSampleKey } from './miraData';
import './Mira.css';

const BAR_DEFAULTS = [6, 12, 18, 8, 14, 10, 16, 12, 7];

export function Mira() {
  usePageMeta(MIRA_DATA.meta);

  const [sampleKey, setSampleKey] = useState<MiraSampleKey>('perovskite');
  const [phaseTab, setPhaseTab] = useState<'ingestion' | 'query'>('ingestion');
  const [playing, setPlaying] = useState(false);
  const [bars, setBars] = useState<number[]>(BAR_DEFAULTS);

  const activeSample = MIRA_SAMPLES[sampleKey];

  useEffect(() => {
    if (!playing) {
      setBars(BAR_DEFAULTS);
      return;
    }
    const id = window.setInterval(() => {
      setBars((prev) => prev.map((_, idx) => 5 + ((idx * 7 + Date.now()) % 14)));
    }, 140);
    return () => window.clearInterval(id);
  }, [playing]);

  return (
    <>
      <HeroStage
        routeKey="/mira"
        eyebrow={MIRA_DATA.hero.eyebrow}
        titleLead={MIRA_DATA.hero.titleLead}
        titleMuted={MIRA_DATA.hero.titleMuted}
        subtitle={MIRA_DATA.hero.subtitle}
        railLabel={MIRA_DATA.hero.railLabel}
        railLinks={MIRA_DATA.hero.railLinks}
        railRightText={MIRA_DATA.hero.railRightText}
        actions={
          <>
            <CapsuleButton variant="light" to="/contact?product=mira">
              <span>Request Research Pilot</span>
              <ArrowRightIcon />
            </CapsuleButton>
            <CapsuleButton variant="ghost-dark" scrollTo="architecture">
              <span>Explore Architecture</span>
              <ArrowDownIcon />
            </CapsuleButton>
          </>
        }
      />

      {/* Interactive MIRA Workstation Simulator */}
      <section id="mira-simulator" className="jt-section surface-slate" data-header-theme="light">
        <div className="jt-container">
          <div className="reveal-on-scroll" style={{ maxWidth: '42rem', marginBottom: '2.5rem' }}>
            <span className="font-mono-kicker jt-kicker">Workstation Preview</span>
            <h2 className="jt-heading-xl">Interactive Tri-Modal Search Console</h2>
            <p className="jt-lead">
              Select a sample research topic below to inspect how MIRA surfaces cited excerpts across documents, diagrams, and audio recordings offline.
            </p>
          </div>

          <div className="mira-console-window reveal-on-scroll">
            <div className="mira-console-topbar">
              <div className="window-dots">
                <span className="window-dot dot-red" />
                <span className="window-dot dot-yellow" />
                <span className="window-dot dot-green" />
              </div>
              <div className="exam-showcase-meta">MIRA Workstation &middot; Electron.js / FastAPI Core</div>
              <span className="jt-badge jt-badge-mira">v1.0 Preview</span>
            </div>

            <div className="mira-telemetry-row">
              <span><strong>Mode:</strong> Air-Gapped Offline</span>
              <span><strong>Vector DB:</strong> ChromaDB / FAISS</span>
              <span><strong>Local LLM:</strong> Ollama / Llama-3</span>
              <span><strong>Network Egress:</strong> 0.00 KB</span>
            </div>

            <div className="mira-sim-body">
              <input
                type="text"
                readOnly
                value={activeSample.query}
                className="mira-query-input"
                aria-label="MIRA Simulated Query Input"
              />

              <div className="mira-chips-row">
                <span className="font-mono-kicker" style={{ color: 'var(--jt-ink-subtle)' }}>
                  Sample Queries:
                </span>
                {(Object.keys(MIRA_SAMPLES) as MiraSampleKey[]).map((key) => (
                  <button
                    key={key}
                    type="button"
                    className={`mira-chip${sampleKey === key ? ' active' : ''}`}
                    onClick={() => setSampleKey(key)}
                  >
                    {MIRA_SAMPLES[key].chipLabel}
                  </button>
                ))}
              </div>

              <div className="mira-results-grid">
                <div className="mira-result-card">
                  <div>
                    <span className="jt-badge jt-badge-active" style={{ marginBottom: '0.5rem' }}>
                      Document Context
                    </span>
                    <div className="mira-citation-tag">{activeSample.docCitation}</div>
                  </div>
                  <p className="mira-snippet" style={{ margin: 0 }}>
                    {activeSample.docSnippet}
                  </p>
                  <div className="mira-score-line">{activeSample.docScore}</div>
                </div>

                <div className="mira-result-card">
                  <div>
                    <span className="jt-badge jt-badge-mira" style={{ marginBottom: '0.5rem' }}>
                      Schematic Diagram
                    </span>
                    <div className="mira-citation-tag">{activeSample.imgCitation}</div>
                  </div>
                  <p className="mira-snippet" style={{ margin: 0 }}>
                    {activeSample.imgSnippet}
                  </p>
                  <div className="mira-score-line">{activeSample.imgScore}</div>
                </div>

                <div className="mira-result-card">
                  <div>
                    <span className="jt-badge" style={{ marginBottom: '0.5rem' }}>
                      Audio Recording
                    </span>
                    <div className="mira-citation-tag">{activeSample.audioCitation}</div>
                  </div>
                  <p className="mira-snippet" style={{ margin: 0 }}>
                    {activeSample.audioSnippet}
                  </p>
                  <div className="mira-audio-row">
                    <button
                      type="button"
                      className="audio-play-btn"
                      aria-label={playing ? 'Pause audio snippet' : 'Play audio snippet'}
                      onClick={() => setPlaying((p) => !p)}
                    >
                      {playing ? '||' : '▶'}
                    </button>
                    <div className="audio-bars">
                      {bars.map((h, i) => (
                        <span key={i} className="wave-bar" style={{ height: `${h}px` }} />
                      ))}
                    </div>
                    <span className="font-mono" style={{ fontSize: '0.72rem', color: 'var(--jt-ink-subtle)' }}>
                      {activeSample.audioTimestamp}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Challenges */}
      <section className="jt-section surface-paper" data-header-theme="light">
        <div className="jt-container">
          <div className="reveal-on-scroll" style={{ maxWidth: '42rem', marginBottom: '2.5rem' }}>
            <span className="font-mono-kicker jt-kicker">The Problem</span>
            <h2 className="jt-heading-xl">Research Knowledge Fragmentation</h2>
          </div>

          <div className="mira-grid-3">
            {MIRA_DATA.challenges.map((c) => (
              <div key={c.title} className="mira-card reveal-on-scroll">
                <h3 className="jt-heading-md">{c.title}</h3>
                <p className="jt-lead" style={{ fontSize: '0.9rem' }}>
                  {c.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 2-Phase Architecture */}
      <section id="architecture" className="jt-section surface-slate" data-header-theme="light">
        <div className="jt-container">
          <div className="reveal-on-scroll" style={{ maxWidth: '42rem', marginBottom: '2rem' }}>
            <span className="font-mono-kicker jt-kicker">System Architecture</span>
            <h2 className="jt-heading-xl">2-Phase Offline Workflow</h2>
          </div>

          <div className="phase-tabs-nav">
            <button
              type="button"
              className={`phase-tab-btn${phaseTab === 'ingestion' ? ' active' : ''}`}
              onClick={() => setPhaseTab('ingestion')}
            >
              Phase 1: Ingestion &amp; Vector Pipeline
            </button>
            <button
              type="button"
              className={`phase-tab-btn${phaseTab === 'query' ? ' active' : ''}`}
              onClick={() => setPhaseTab('query')}
            >
              Phase 2: Local Query &amp; RAG Engine
            </button>
          </div>

          <div className="mira-grid-4">
            {MIRA_DATA.phases[phaseTab].map((step) => (
              <div key={step.num} className="mira-card reveal-on-scroll">
                <div className="font-mono-kicker" style={{ color: 'var(--jt-cobalt)', marginBottom: '0.45rem' }}>
                  {step.num}
                </div>
                <h3 className="jt-heading-md">{step.title}</h3>
                <p className="jt-lead" style={{ fontSize: '0.88rem' }}>
                  {step.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6 Core Capabilities */}
      <section className="jt-section surface-paper" data-header-theme="light">
        <div className="jt-container">
          <div className="reveal-on-scroll" style={{ maxWidth: '42rem', marginBottom: '2.5rem' }}>
            <span className="font-mono-kicker jt-kicker">Platform Capabilities</span>
            <h2 className="jt-heading-xl">6 Core Institutional Capabilities</h2>
          </div>

          <div className="mira-grid-3">
            {MIRA_DATA.capabilities.map((cap) => (
              <div key={cap.title} className="mira-card reveal-on-scroll">
                <h3 className="jt-heading-md">{cap.title}</h3>
                <p className="jt-lead" style={{ fontSize: '0.88rem', marginBottom: '0.85rem' }}>
                  {cap.desc}
                </p>
                <div className="font-mono-kicker" style={{ color: 'var(--jt-cobalt)' }}>
                  {cap.tag}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Deployment Specs Table */}
      <section className="jt-section surface-slate" data-header-theme="light">
        <div className="jt-container-narrow">
          <div className="reveal-on-scroll" style={{ marginBottom: '2rem' }}>
            <span className="font-mono-kicker jt-kicker">Specifications</span>
            <h2 className="jt-heading-xl">Workstation Deployment Stack</h2>
          </div>

          <table className="mira-spec-table reveal-on-scroll">
            <thead>
              <tr>
                <th>Architecture Layer</th>
                <th>Technical Specification</th>
              </tr>
            </thead>
            <tbody>
              {MIRA_DATA.specsTable.map(([layer, spec]) => (
                <tr key={layer}>
                  <td><strong>{layer}</strong></td>
                  <td>{spec}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className="jt-section-compact surface-oled" data-header-theme="dark">
        <div className="jt-container-narrow jt-cta-band reveal-on-scroll">
          <span className="font-mono-kicker jt-kicker">Lab Pilot</span>
          <h2 className="jt-heading-xl">Deploy MIRA Inside Your Research Lab</h2>
          <div className="jt-cta-actions">
            <CapsuleButton variant="light" to="/contact?product=mira">
              <span>Request Workstation Pilot</span>
              <ArrowRightIcon />
            </CapsuleButton>
          </div>
        </div>
      </section>
    </>
  );
}
