import { usePageMeta } from '../../hooks/usePageMeta';
import { HeroStage } from '../../components/HeroStage/HeroStage';
import { CapsuleButton } from '../../components/CapsuleButton/CapsuleButton';
import { ArrowRightIcon } from '../../components/Icons';
import { SOLUTIONS_DATA } from './solutionsData';
import './Solutions.css';

export function Solutions() {
  usePageMeta(SOLUTIONS_DATA.meta);

  return (
    <>
      <HeroStage
        routeKey="/solutions"
        eyebrow={SOLUTIONS_DATA.hero.eyebrow}
        titleLead={SOLUTIONS_DATA.hero.titleLead}
        titleMuted={SOLUTIONS_DATA.hero.titleMuted}
        subtitle={SOLUTIONS_DATA.hero.subtitle}
        railLabel={SOLUTIONS_DATA.hero.railLabel}
        railLinks={SOLUTIONS_DATA.hero.railLinks}
        railRightText={SOLUTIONS_DATA.hero.railRightText}
        actions={
          <>
            <CapsuleButton variant="light" scrollTo="software">
              <span>Software &amp; IT</span>
            </CapsuleButton>
            <CapsuleButton variant="ghost-dark" scrollTo="hardware">
              <span>Hardware &amp; Robotics</span>
            </CapsuleButton>
            <CapsuleButton variant="ghost-dark" scrollTo="applied-ai">
              <span>Applied AI</span>
            </CapsuleButton>
          </>
        }
      />

      {SOLUTIONS_DATA.tracks.map((track) => (
        <section
          key={track.id}
          id={track.id}
          className={`jt-section ${track.surface === 'slate' ? 'surface-slate' : 'surface-paper'}`}
          data-header-theme="light"
        >
          <div className="jt-container">
            <div className="jt-split-12">
              <div className="jt-span-5 solutions-sticky-col reveal-rows">
                {track.kicker ? (
                  <span className="font-mono-kicker jt-kicker">{track.kicker}</span>
                ) : null}
                <h2 className="jt-heading-xl">{track.title}</h2>
                <p className="jt-lead" style={{ marginBottom: '1.75rem' }}>
                  {track.description}
                </p>

                {track.primaryAction ? (
                  <CapsuleButton variant="ink" size="sm" to={track.primaryAction.to}>
                    <span>{track.primaryAction.label}</span>
                    <ArrowRightIcon />
                  </CapsuleButton>
                ) : null}

                {track.secondaryLinks ? (
                  <div className="solutions-secondary-row">
                    {track.secondaryLinks.map((linkItem) => (
                      <CapsuleButton
                        key={linkItem.label}
                        variant="ghost-light"
                        size="sm"
                        to={linkItem.to}
                        scrollTo={linkItem.scrollTo}
                      >
                        <span>{linkItem.label}</span>
                      </CapsuleButton>
                    ))}
                  </div>
                ) : null}
              </div>

              <div className="jt-span-7 jt-divide-list reveal-rows">
                {track.items.map((item) => (
                  <div
                    key={item.title}
                    className="jt-divide-item"
                  >
                    <h3 className="jt-heading-md">{item.title}</h3>
                    <p className="jt-lead" style={{ fontSize: '0.9375rem' }}>
                      {item.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>
      ))}

      <section className="jt-section-compact surface-oled" data-header-theme="dark">
        <div className="jt-container-narrow jt-cta-band reveal-rows">
          <span className="font-mono-kicker jt-kicker">{SOLUTIONS_DATA.ctaBand.kicker}</span>
          <h2 className="jt-heading-xl">
            Accelerate your work with <span className="heading-accent">Jaitraya TechnoLabs LLP.</span>
          </h2>
          <p className="solutions-cta-sub">{SOLUTIONS_DATA.ctaBand.subtitle}</p>
          <div className="jt-cta-actions">
            <CapsuleButton variant="light" to={SOLUTIONS_DATA.ctaBand.buttonTo}>
              <span>{SOLUTIONS_DATA.ctaBand.buttonLabel}</span>
              <ArrowRightIcon />
            </CapsuleButton>
          </div>
        </div>
      </section>
    </>
  );
}
