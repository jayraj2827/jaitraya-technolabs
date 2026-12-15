import { usePageMeta } from '../../hooks/usePageMeta';
import { HeroStage } from '../../components/HeroStage/HeroStage';
import { CapsuleButton } from '../../components/CapsuleButton/CapsuleButton';
import { ArrowDownIcon, ArrowRightIcon } from '../../components/Icons';
import { PROJECTS_DATA } from './projectsData';
import './Projects.css';

export function Projects() {
  usePageMeta(PROJECTS_DATA.meta);

  return (
    <>
      <HeroStage
        routeKey="/projects"
        eyebrow={PROJECTS_DATA.hero.eyebrow}
        titleLead={PROJECTS_DATA.hero.titleLead}
        titleMuted={PROJECTS_DATA.hero.titleMuted}
        subtitle={PROJECTS_DATA.hero.subtitle}
        railLabel={PROJECTS_DATA.hero.railLabel}
        railLinks={PROJECTS_DATA.hero.railLinks}
        railRightText={PROJECTS_DATA.hero.railRightText}
        actions={
          <>
            <CapsuleButton variant="light" scrollTo="rnd-list">
              <span>Explore Prototypes</span>
              <ArrowDownIcon />
            </CapsuleButton>
            <CapsuleButton variant="ghost-dark" to="/solutions" scrollTo="hardware">
              <span>Robotics Solutions</span>
            </CapsuleButton>
          </>
        }
      />

      <section id="rnd-list" className="jt-section surface-slate" data-header-theme="light">
        <div className="jt-container">
          <div className="projects-stack">
            {PROJECTS_DATA.projects.map((project) => (
              <article key={project.id} id={project.id} className="project-article reveal-rows">
                <div className="project-top-row">
                  <div>
                    <div className="project-title-row">
                      <h2 className="jt-heading-xl" style={{ marginBottom: 0 }}>
                        {project.name}
                      </h2>
                      <span className="jt-badge jt-badge-active">
                        <span className="jt-badge-dot" />
                        {project.badge}
                      </span>
                    </div>
                    <div style={{ fontSize: '0.9rem', color: 'var(--jt-ink-subtle)', fontWeight: 600 }}>
                      {project.subtitle}
                    </div>
                  </div>
                  <span className="jt-badge">{project.tag}</span>
                </div>

                <p className="jt-lead" style={{ maxWidth: '52rem' }}>
                  {project.description}
                </p>

                <div className="project-highlights-box">
                  {project.highlights.map((h) => (
                    <div key={h} className="project-highlight-item">
                      <span className="project-highlight-dot">&bull;</span>
                      <span>{h}</span>
                    </div>
                  ))}
                </div>

                <div className="project-footer-meta">
                  <strong>Research Focus:</strong> {project.focus}
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="jt-section-compact surface-oled" data-header-theme="dark">
        <div className="jt-container-narrow jt-cta-band reveal-rows">
          <span className="font-mono-kicker jt-kicker">Flagship Platforms</span>
          <h2 className="jt-heading-xl">See Our Production Software Platforms</h2>
          <div className="jt-cta-actions">
            <CapsuleButton variant="light" to="/products">
              <span>View Products</span>
              <ArrowRightIcon />
            </CapsuleButton>
          </div>
        </div>
      </section>
    </>
  );
}
