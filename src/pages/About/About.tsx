import { SITE } from '../../data/site';
import { usePageMeta } from '../../hooks/usePageMeta';
import { HeroStage } from '../../components/HeroStage/HeroStage';
import { CapsuleButton } from '../../components/CapsuleButton/CapsuleButton';
import { ArrowDownIcon, ArrowRightIcon } from '../../components/Icons';
import { TechStackCloud } from './TechStackCloud';
import { ABOUT_DATA } from './aboutData';
import './About.css';

export function About() {
  usePageMeta(ABOUT_DATA.meta);
  const { story, promiseCards, stack, missionVision, process, teamProfile } = ABOUT_DATA;

  return (
    <>
      <HeroStage
        routeKey="/about"
        eyebrow={ABOUT_DATA.hero.eyebrow}
        titleLead={ABOUT_DATA.hero.titleLead}
        titleMuted={ABOUT_DATA.hero.titleMuted}
        subtitle={ABOUT_DATA.hero.subtitle}
        railLabel={ABOUT_DATA.hero.railLabel}
        railLinks={ABOUT_DATA.hero.railLinks}
        railRightText={ABOUT_DATA.hero.railRightText}
        actions={
          <>
            <CapsuleButton variant="light" scrollTo="practice">
              <span>Our Story</span>
              <ArrowDownIcon />
            </CapsuleButton>
            <CapsuleButton variant="ghost-dark" to="/contact">
              <span>Contact Us</span>
            </CapsuleButton>
          </>
        }
      />

      {/* Section 2: Centered Brand Story + Idea · Intelligence · Impact */}
      <section id="practice" className="jt-section surface-paper" data-header-theme="light">
        <div className="jt-container">
          <div className="about-story-center reveal-rows">
            <span className="font-mono-kicker jt-kicker">{story.kicker}</span>
            <h2 className="jt-heading-xl">{story.title}</h2>
            <div className="about-story-copy">
              {story.paragraphs.map((p, idx) => (
                <p key={idx} className="jt-lead">
                  {p}
                </p>
              ))}
            </div>
          </div>

          <div className="promise-cards-grid reveal-rows">
            {promiseCards.map((card) => (
              <div key={card.title} className="promise-card">
                <h3 className="promise-card-title">{card.title}</h3>
                <p className="promise-card-desc">{card.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Section 3: Our Stack ("Technologies we work with" Visual Constellation) */}
      <section id="our-stack" className="jt-section surface-slate" data-header-theme="light">
        <div className="jt-container">
          <div className="jt-split-12 stack-split">
            <div className="jt-span-5 reveal-rows">
              <span className="font-mono-kicker jt-kicker">{stack.kicker}</span>
              <h2 className="jt-heading-xl">
                {stack.titleLead} <span className="heading-accent">{stack.titleAccent}</span>
              </h2>
              <p className="jt-lead">{stack.description}</p>
            </div>

            <div className="jt-span-7">
              <TechStackCloud />
            </div>
          </div>
        </div>
      </section>

      {/* Section 4: Mission & Vision + Clear 5-Step Process */}
      <section className="jt-section surface-paper" data-header-theme="light">
        <div className="jt-container">
          <div className="reveal-rows mv-grid">
            <div className="mv-card">
              <span className="font-mono-kicker mv-card-kicker">{missionVision.mission.kicker}</span>
              <h3 className="mv-card-title">{missionVision.mission.title}</h3>
              <p className="mv-card-body">{missionVision.mission.body}</p>
            </div>
            <div className="mv-card is-cobalt">
              <span className="font-mono-kicker mv-card-kicker">{missionVision.vision.kicker}</span>
              <h3 className="mv-card-title">{missionVision.vision.title}</h3>
              <p className="mv-card-body">{missionVision.vision.body}</p>
            </div>
          </div>

          <div>
            <div className="reveal-rows">
              <span className="font-mono-kicker jt-kicker">{process.kicker}</span>
              <h2 className="jt-heading-xl" style={{ marginBottom: '2.25rem' }}>
                {process.title}
              </h2>
            </div>
            <div className="steps-grid-5 reveal-rows">
              {process.steps.map((step) => (
                <div key={step.title} className="process-step-card">
                  <div className="process-step-num">{step.num}</div>
                  <h3 className="process-step-title">{step.title}</h3>
                  <p className="process-step-desc">{step.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Section 5: Working With Us & Company Profile */}
      <section id="team" className="jt-section surface-slate" data-header-theme="light">
        <div className="jt-container">
          <div className="jt-split-12">
            <div className="jt-span-6 reveal-rows">
              <span className="font-mono-kicker jt-kicker">{teamProfile.kicker}</span>
              <h2 className="jt-heading-xl">{teamProfile.title}</h2>
              <p className="jt-lead" style={{ maxWidth: '34rem', marginBottom: '2rem' }}>
                {teamProfile.description}
              </p>
              <CapsuleButton variant="ink" size="sm" to={teamProfile.ctaTo}>
                <span>{teamProfile.ctaLabel}</span>
                <ArrowRightIcon />
              </CapsuleButton>
            </div>

            <div className="jt-span-6 reveal-on-scroll reveal-right corporate-card">
              <span
                className="font-mono-kicker"
                style={{ color: 'var(--jt-ink-subtle)', display: 'block', marginBottom: '1.25rem' }}
              >
                {teamProfile.corporateHeading}
              </span>

              <dl className="corp-dl reveal-rows">
                {teamProfile.rows.map((row) => (
                  <div key={row.key} className="corp-row">
                    <dt className="font-mono-kicker">{row.key}</dt>
                    <dd>{row.val}</dd>
                  </div>
                ))}

                <div className="corp-row">
                  <dt className="font-mono-kicker">Partner</dt>
                  <dd>
                    <a
                      href={SITE.cmxcixUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label="CMXCIX TechnoLabs Official Site"
                      className="corp-alliance-badge"
                    >
                      <span className="corp-alliance-favicon">
                        <img src={SITE.logos.cmxcixFavicon} alt="CMXCIX Favicon" width="32" height="32" />
                      </span>
                      <img
                        src={SITE.logos.cmxcixOfficial}
                        alt="CMXCIX techno labs"
                        width="1000"
                        height="150"
                        className="corp-alliance-logo logo-crisp"
                      />
                    </a>
                  </dd>
                </div>
              </dl>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
