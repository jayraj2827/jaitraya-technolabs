import { usePageMeta } from '../../hooks/usePageMeta';
import { HeroStage } from '../../components/HeroStage/HeroStage';
import { CapsuleButton } from '../../components/CapsuleButton/CapsuleButton';
import { ArrowDownIcon, ArrowRightIcon } from '../../components/Icons';
import { TECHNOLOGY_DATA } from './technologyData';
import './Technology.css';

export function Technology() {
  usePageMeta(TECHNOLOGY_DATA.meta);

  return (
    <>
      <HeroStage
        routeKey="/technology"
        eyebrow={TECHNOLOGY_DATA.hero.eyebrow}
        titleLead={TECHNOLOGY_DATA.hero.titleLead}
        titleMuted={TECHNOLOGY_DATA.hero.titleMuted}
        subtitle={TECHNOLOGY_DATA.hero.subtitle}
        railLabel={TECHNOLOGY_DATA.hero.railLabel}
        railLinks={TECHNOLOGY_DATA.hero.railLinks}
        railRightText={TECHNOLOGY_DATA.hero.railRightText}
        actions={
          <>
            <CapsuleButton variant="light" scrollTo="disciplines">
              <span>Explore Stack</span>
              <ArrowDownIcon />
            </CapsuleButton>
            <CapsuleButton variant="ghost-dark" to="/solutions">
              <span>View Solutions</span>
            </CapsuleButton>
          </>
        }
      />

      <section id="disciplines" className="jt-section surface-slate" data-header-theme="light">
        <div className="jt-container">
          <div className="reveal-on-scroll" style={{ maxWidth: '42rem', marginBottom: '2.75rem' }}>
            <span className="font-mono-kicker jt-kicker">Core Capabilities</span>
            <h2 className="jt-heading-xl">Engineering Pillars Behind Our Platforms</h2>
            <p className="jt-lead">
              Every discipline listed here powers active production software in Mulyankan AI, MIRA Workstation, and custom institutional deployments.
            </p>
          </div>

          <div className="tech-grid-2">
            {TECHNOLOGY_DATA.pillars.map((pillar) => (
              <div key={pillar.id} id={pillar.id} className="tech-card reveal-on-scroll">
                <div>
                  <span className="jt-badge jt-badge-active" style={{ marginBottom: '1rem' }}>
                    <span className="jt-badge-dot" />
                    {pillar.badge}
                  </span>
                  <h3 className="jt-heading-md">{pillar.title}</h3>
                  <p className="jt-lead" style={{ fontSize: '0.92rem' }}>
                    {pillar.desc}
                  </p>
                </div>

                <ul className="tech-bullets">
                  {pillar.bullets.map((b) => (
                    <li key={b}>{b}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="rnd-tracks" className="jt-section surface-paper" data-header-theme="light">
        <div className="jt-container">
          <div className="reveal-on-scroll" style={{ maxWidth: '42rem', marginBottom: '2.5rem' }}>
            <span className="font-mono-kicker jt-kicker">Research &amp; Development</span>
            <h2 className="jt-heading-xl">Active R&amp;D Focus Areas</h2>
          </div>

          <div className="tech-grid-3">
            {TECHNOLOGY_DATA.rndTracks.map((track) => (
              <div key={track.tag} className="tech-card reveal-on-scroll">
                <div>
                  <span className="jt-badge" style={{ marginBottom: '0.9rem' }}>
                    {track.tag}
                  </span>
                  <h3 className="jt-heading-md">{track.title}</h3>
                  <p className="jt-lead" style={{ fontSize: '0.88rem' }}>
                    {track.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="jt-section-compact surface-oled" data-header-theme="dark">
        <div className="jt-container-narrow jt-cta-band reveal-on-scroll">
          <span className="font-mono-kicker jt-kicker">Production Platforms</span>
          <h2 className="jt-heading-xl">See These Systems Running in Production</h2>
          <div className="jt-cta-actions">
            <CapsuleButton variant="light" to="/products">
              <span>Explore Flagship Platforms</span>
              <ArrowRightIcon />
            </CapsuleButton>
          </div>
        </div>
      </section>
    </>
  );
}
