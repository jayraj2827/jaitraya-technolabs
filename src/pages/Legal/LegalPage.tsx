import { usePageMeta } from '../../hooks/usePageMeta';
import { HeroStage } from '../../components/HeroStage/HeroStage';
import { CapsuleButton } from '../../components/CapsuleButton/CapsuleButton';
import { ArrowRightIcon } from '../../components/Icons';
import { LEGAL_DOCUMENTS, type LegalSlug } from './legalData';
import './LegalPage.css';

export function LegalPage({ slug }: { slug: LegalSlug }) {
  const doc = LEGAL_DOCUMENTS[slug];

  usePageMeta({
    title: doc.metaTitle,
    description: doc.metaDescription,
    canonicalPath: `/legal/${doc.slug}`,
    noindex: true
  });

  return (
    <>
      <HeroStage
        routeKey={`/legal/${doc.slug}`}
        eyebrow={doc.kicker}
        titleLead={doc.title}
        subtitle={doc.effectiveLabel}
        railLabel="Governance"
        railLinks={[{ label: doc.title }]}
        railRightText="Jaitraya TechnoLabs LLP"
      />

      <section className="jt-section surface-slate" data-header-theme="light">
        <div className="jt-container-narrow">
          <div className="legal-card reveal-on-scroll">
            {doc.sections.map((section) => (
              <div key={section.heading} className="legal-block">
                <h2 className="jt-heading-md">{section.heading}</h2>
                <p className="jt-lead" style={{ fontSize: '0.95rem' }}>
                  {section.body}
                </p>
                {section.bullets ? (
                  <ul className="legal-bullets">
                    {section.bullets.map((b) => (
                      <li key={b}>{b}</li>
                    ))}
                  </ul>
                ) : null}
              </div>
            ))}
          </div>

          <div style={{ marginTop: '2.5rem', textAlign: 'center' }}>
            <CapsuleButton variant="ink" size="sm" to="/">
              <span>Return to Homepage</span>
              <ArrowRightIcon />
            </CapsuleButton>
          </div>
        </div>
      </section>
    </>
  );
}
