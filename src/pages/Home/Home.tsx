import { Link } from 'react-router-dom';
import { SITE } from '../../data/site';
import { usePageMeta } from '../../hooks/usePageMeta';
import { HeroStage } from '../../components/HeroStage/HeroStage';
import { CapsuleButton } from '../../components/CapsuleButton/CapsuleButton';
import { ArrowRightIcon } from '../../components/Icons';
import { HOME_DATA, type HomeServiceItem } from './homeData';
import { ProductSlider } from './ProductSlider';
import { HowWeWorkSlider } from './HowWeWorkSlider';
import './Home.css';

function ServiceIcon({ id }: { id: HomeServiceItem['id'] }) {
  switch (id) {
    case 'mobile':
      return (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <rect x="6" y="2" width="12" height="20" rx="2.5" />
          <path d="M11 18h2" />
        </svg>
      );
    case 'web':
      return (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <rect x="2" y="4" width="20" height="14" rx="2" />
          <path d="M2 8h20M8 22h8M12 18v4" />
        </svg>
      );
    case 'uiux':
      return (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M12 19l7-7 3 3-7 7-3-3z" />
          <path d="M18 13l-1.5-7.5L2 2l3.5 14.5L13 18l5-5z" />
          <circle cx="11" cy="11" r="2" />
        </svg>
      );
    case 'software':
      return (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M16 18l6-6-6-6M8 6l-6 6 6 6M14 4l-4 16" />
        </svg>
      );
    default:
      return (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <rect x="4" y="4" width="16" height="16" rx="2" />
          <rect x="9" y="9" width="6" height="6" />
          <path d="M9 1v3M15 1v3M9 20v3M15 20v3M20 9h3M20 14h3M1 9h3M1 14h3" />
        </svg>
      );
  }
}

export function Home() {
  usePageMeta(HOME_DATA.meta);

  return (
    <>
      <HeroStage
        routeKey="/"
        eyebrow={HOME_DATA.hero.eyebrow}
        titleLead={HOME_DATA.hero.titleLead}
        titleMuted={HOME_DATA.hero.titleMuted}
        subtitle={HOME_DATA.hero.subtitle}
        railLabel={HOME_DATA.hero.railLabel}
        railLinks={HOME_DATA.hero.railLinks}
        railRightText={HOME_DATA.hero.railRightText}
        actions={
          <>
            <CapsuleButton variant="light" scrollTo={HOME_DATA.hero.primaryCta.scrollTo}>
              <span>{HOME_DATA.hero.primaryCta.label}</span>
              <ArrowRightIcon />
            </CapsuleButton>
            <CapsuleButton variant="ghost-dark" to={HOME_DATA.hero.secondaryCta.to}>
              <span>{HOME_DATA.hero.secondaryCta.label}</span>
            </CapsuleButton>
          </>
        }
      />

      {/* Minimal 6-Sector Hairline Strip */}
      <section className="sector-strip-band" data-header-theme="dark" aria-label="Industries Served">
        <div className="sector-strip-inner">
          <span className="font-mono-kicker sector-strip-label reveal-on-scroll">Domains</span>
          <ul className="sector-strip-list reveal-rows">
            {HOME_DATA.sectors.map((sector) => (
              <li key={sector} className="sector-strip-item">
                {sector}
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Section 2: Flagship Products Interactive Carousel */}
      <section id="products-showcase" className="jt-section surface-paper" data-header-theme="light">
        <div className="jt-container">
          <div className="reveal-rows showcase-header">
            <span className="font-mono-kicker jt-kicker">Ready-Made &amp; In-House</span>
            <h2 className="jt-heading-xl">
              Flagship <span className="heading-accent">Platforms</span>
            </h2>
            <p className="jt-lead">{HOME_DATA.showcaseIntro.subtitle}</p>
          </div>

          <ProductSlider />
        </div>
      </section>

      {/* Section 3: What We Do (Sticky Intro Right + 6 Cards Left) */}
      <section id="core-disciplines" className="jt-section surface-slate" data-header-theme="light">
        <div className="jt-container">
          <div className="jt-split-12">
            <div className="jt-span-5 jt-order-2 services-sticky reveal-rows">
              <span className="font-mono-kicker jt-kicker">{HOME_DATA.servicesIntro.kicker}</span>
              <h2 className="jt-heading-xl">
                Our <span className="heading-accent">Services</span>
              </h2>
              <p className="jt-lead" style={{ marginBottom: '2rem' }}>
                {HOME_DATA.servicesIntro.description}
              </p>
              <CapsuleButton variant="ink" size="sm" to={HOME_DATA.servicesIntro.ctaTo}>
                <span>{HOME_DATA.servicesIntro.ctaLabel}</span>
                <ArrowRightIcon />
              </CapsuleButton>
            </div>

            <div className="jt-span-7 jt-order-1 services-cards-grid reveal-rows">
              {HOME_DATA.services.map((service) => (
                <Link
                  key={service.id}
                  to={service.to}
                  state={service.scrollTo ? { scrollTo: service.scrollTo } : undefined}
                  className="service-card-clean"
                >
                  <div>
                    <div className="service-card-head-row">
                      <div className="service-icon-box">
                        <ServiceIcon id={service.id} />
                      </div>
                      {service.id === 'robotics-ai' ? (
                        <span className="service-badge-new">NEW</span>
                      ) : null}
                    </div>
                    <h3 className="service-card-title">{service.title}</h3>
                    <p className="service-card-desc">{service.description}</p>
                  </div>
                  <span className="service-card-link">
                    <span>{service.ctaLabel}</span>
                    <ArrowRightIcon className="btn-icon-svg discipline-arrow" />
                  </span>
                </Link>
              ))}

              <Link to={HOME_DATA.serviceCtaCard.to} className="service-card-cta">
                <div>
                  <span className="font-mono-kicker service-card-cta-kicker">
                    {HOME_DATA.serviceCtaCard.kicker}
                  </span>
                  <h3 className="service-card-cta-title">{HOME_DATA.serviceCtaCard.title}</h3>
                  <p className="service-card-cta-desc">{HOME_DATA.serviceCtaCard.description}</p>
                </div>
                <span className="service-card-cta-link">
                  <span>{HOME_DATA.serviceCtaCard.ctaLabel}</span>
                  <ArrowRightIcon className="btn-icon-svg discipline-arrow" />
                </span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Section 4: How We Work (Centered Minimal Carousel Matching Secondary Site) */}
      <section id="how-we-work" className="jt-section surface-paper" data-header-theme="light">
        <div className="jt-container">
          <div className="reveal-rows work-center-header">
            <span className="font-mono-kicker jt-kicker">{HOME_DATA.howWeWork.kicker}</span>
            <h2 className="jt-heading-xl" style={{ marginBottom: 0 }}>
              How We <span className="heading-accent">Work</span>
            </h2>
            <p className="work-summary">{HOME_DATA.howWeWork.summary}</p>
          </div>

          <HowWeWorkSlider />
        </div>
      </section>

      {/* Section 5: Strategic Collaboration (CMXCIX OLED) */}
      <section id="strategic-collaborations" className="jt-section surface-oled" data-header-theme="dark">
        <div className="jt-container">
          <div className="reveal-rows collab-topbar">
            <span className="font-mono-kicker jt-kicker" style={{ marginBottom: 0 }}>
              {HOME_DATA.collaboration.kicker}
            </span>
            <span className="font-mono-kicker collab-meta">{HOME_DATA.collaboration.meta}</span>
          </div>

          <div className="collab-layout">
            <div className="collab-brand-col reveal-on-scroll reveal-left">
              <a
                href={SITE.cmxcixUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="CMXCIX TechnoLabs Official Site"
                className="collab-logo-link"
              >
                <div className="collab-favicon-box">
                  <img src={SITE.logos.cmxcixFavicon} alt="CMXCIX TechnoLabs Favicon" width="32" height="32" />
                </div>
                <img
                  src={SITE.logos.cmxcixOfficial}
                  alt="CMXCIX techno labs Official Logo"
                  width="1000"
                  height="150"
                  className="collab-wordmark-img logo-crisp"
                />
              </a>

              <div className="collab-pillars">
                {HOME_DATA.collaboration.pillars.map((pillar, idx) => (
                  <div key={pillar.title} className={`collab-pillar${idx > 0 ? ' has-divider' : ''}`}>
                    <div className="collab-pillar-title">{pillar.title}</div>
                    <div className="collab-pillar-sub">{pillar.subtitle}</div>
                  </div>
                ))}
              </div>
            </div>

            <div className="collab-copy-col reveal-rows">
              <h2 className="jt-heading-xl">
                Collaborating with <span className="heading-accent">CMXCIX TechnoLabs LLP</span>
              </h2>
              <p className="collab-desc">{HOME_DATA.collaboration.description}</p>
              <div className="collab-cta-row">
                <CapsuleButton variant="monochrome" href={SITE.cmxcixUrl} external>
                  <span>{HOME_DATA.collaboration.ctaLabel}</span>
                  <ArrowRightIcon />
                </CapsuleButton>
                <span className="font-mono collab-host">{SITE.cmxcixDisplayHost}</span>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
