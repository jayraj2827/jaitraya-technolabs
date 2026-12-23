import { Link } from 'react-router-dom';
import { SITE } from '../../data/site';
import { usePageMeta } from '../../hooks/usePageMeta';
import { HeroStage } from '../../components/HeroStage/HeroStage';
import { CapsuleButton } from '../../components/CapsuleButton/CapsuleButton';
import { ArrowDownIcon, ArrowRightIcon, ArrowUpRightIcon } from '../../components/Icons';
import { PRODUCTS_DATA } from './productsData';
import './Products.css';

interface FlagshipSectionProps {
  product: {
    id: string;
    badge: string;
    icon: string;
    name: string;
    nameAccent: string;
    tagline: string;
    description: string;
    highlights: Array<{ title: string; desc: string }>;
    metrics: Array<{ value: string; label: string; cobalt: boolean }>;
  };
  surface: 'paper' | 'slate';
  darkIcon?: boolean;
  metricsLabel: string;
  cta: {
    label: string;
    href?: string;
    to?: string;
    external?: boolean;
  };
}

function FlagshipProductSection({
  product,
  surface,
  darkIcon = false,
  metricsLabel,
  cta
}: FlagshipSectionProps) {
  const isPaperSection = surface === 'paper';

  return (
    <section id={product.id} className={`jt-section surface-${surface}`} data-header-theme="light">
      <div className="jt-container">
        <div className="jt-split-12">
          <div className="jt-span-7">
            <div className="reveal-rows">
              <span className="font-mono-kicker jt-kicker">{product.badge}</span>

              <div className="product-header-lockup">
                <img
                  src={product.icon}
                  alt={`${product.name}${product.nameAccent ? ` ${product.nameAccent}` : ''}`}
                  className={`product-icon-box${darkIcon ? ' is-dark' : ''}`}
                />
                <div>
                  <h2 className="jt-heading-xl" style={{ marginBottom: 0 }}>
                    {product.name}
                    {product.nameAccent ? (
                      <>
                        {' '}
                        <span className="heading-accent">{product.nameAccent}</span>
                      </>
                    ) : null}
                  </h2>
                  <span className="product-subtag">{product.tagline}</span>
                </div>
              </div>

              <p className="jt-lead" style={{ maxWidth: '42rem' }}>
                {product.description}
              </p>
            </div>

            <div className="product-features-grid reveal-rows">
              {product.highlights.map((item) => (
                <div key={item.title} className="product-feature-card">
                  <span className="product-spec-title">{item.title}</span>
                  <span className="product-spec-desc">{item.desc}</span>
                </div>
              ))}
            </div>

            <div className="product-actions reveal-rows">
              <CapsuleButton variant="ink" size="sm" href={cta.href} to={cta.to} external={cta.external}>
                <span>{cta.label}</span>
                {cta.external ? <ArrowUpRightIcon /> : <ArrowRightIcon />}
              </CapsuleButton>
            </div>
          </div>

          <div
            className={`jt-span-5 metrics-card metrics-sticky reveal-rows ${isPaperSection ? 'is-slate' : 'is-white'}`}
          >
            <span
              className="font-mono-kicker"
              style={{ color: 'var(--jt-ink-subtle)', display: 'block', marginBottom: '1.5rem' }}
            >
              {metricsLabel}
            </span>

            <div className="metrics-stack reveal-rows">
              {product.metrics.map((m) => (
                <div key={m.label}>
                  <div className={`metric-big-val${m.cobalt ? ' is-cobalt' : ''}`}>{m.value}</div>
                  <div className="font-mono-kicker metric-big-label">{m.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export function Products() {
  usePageMeta(PRODUCTS_DATA.meta);
  const { mulyankan, mira, examveriq, configurableIntro, configurableProducts, ctaBand } = PRODUCTS_DATA;

  return (
    <>
      <HeroStage
        routeKey="/products"
        eyebrow={PRODUCTS_DATA.hero.eyebrow}
        titleLead={PRODUCTS_DATA.hero.titleLead}
        titleMuted={PRODUCTS_DATA.hero.titleMuted}
        subtitle={PRODUCTS_DATA.hero.subtitle}
        railLabel={PRODUCTS_DATA.hero.railLabel}
        railLinks={PRODUCTS_DATA.hero.railLinks}
        railRightText={PRODUCTS_DATA.hero.railRightText}
        actions={
          <>
            <CapsuleButton variant="light" scrollTo="mulyankan">
              <span>Mulyankan AI</span>
              <ArrowDownIcon />
            </CapsuleButton>
            <CapsuleButton variant="ghost-dark" scrollTo="platforms">
              <span>Business Platforms</span>
            </CapsuleButton>
          </>
        }
      />

      {/* Product 01: Mulyankan AI */}
      <FlagshipProductSection
        product={mulyankan}
        surface="paper"
        metricsLabel="Validated Metrics & Execution"
        cta={{
          label: `Launch Portal (${SITE.mulyankanDisplayHost})`,
          href: SITE.mulyankanUrl,
          external: true
        }}
      />

      {/* Product 02: Examveriq */}
      <FlagshipProductSection
        product={examveriq}
        surface="slate"
        metricsLabel="Architecture & Lifecycle"
        cta={{
          label: 'Request Examveriq Demo',
          to: '/contact?product=examveriq'
        }}
      />

      {/* Product 03: MIRA Workstation */}
      <FlagshipProductSection
        product={mira}
        surface="paper"
        darkIcon
        metricsLabel="Validated Metrics & Execution"
        cta={{
          label: 'Request Workstation Pilot',
          to: '/contact?product=mira'
        }}
      />

      {/* Section 4: Configurable Platforms (Alternating Left/Right Visual Showcase) */}
      <section id="platforms" className="jt-section surface-slate" data-header-theme="light">
        <div className="jt-container">
          <div className="configurable-header reveal-rows">
            <span className="font-mono-kicker jt-kicker">{configurableIntro.kicker}</span>
            <h2 className="jt-heading-xl">
              {configurableIntro.titleLead}{' '}
              <span className="heading-accent">{configurableIntro.titleAccent}</span>
            </h2>
            <p className="jt-lead">{configurableIntro.subtitle}</p>
          </div>

          <div className="configurable-rows">
            {configurableProducts.map((item) => {
              const isImgLeft = item.imagePosition === 'left';
              return (
                <div
                  key={item.id}
                  id={item.id}
                  className={`prod-feature-row${isImgLeft ? ' is-img-left' : ''}`}
                >
                  <div className="prod-copy-col">
                    <div className="reveal-rows">
                      <h3 className="prod-row-title">{item.title}</h3>
                      <p className="jt-lead">{item.description}</p>
                    </div>

                    <ul className="prod-row-bullets reveal-rows">
                      {item.features.map((feat) => (
                        <li key={feat}>{feat}</li>
                      ))}
                    </ul>

                    <div className="reveal-on-scroll reveal-delay-2">
                      <Link to={`/contact?inquiryType=${item.inquiryType}`} className="prod-learn-link">
                        <span>Learn More</span>
                        <ArrowRightIcon />
                      </Link>
                    </div>
                  </div>

                  <div className={`prod-media-col reveal-on-scroll ${isImgLeft ? 'reveal-left' : 'reveal-right'}`}>
                    <div className="prod-media-frame">
                      <img src={item.image} alt={item.imageAlt} loading="lazy" />
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Minimal Dark CTA */}
      <section className="jt-section-compact surface-oled" data-header-theme="dark">
        <div className="jt-container-narrow jt-cta-band reveal-rows">
          <span className="font-mono-kicker jt-kicker">{ctaBand.kicker}</span>
          <h2 className="jt-heading-xl">
            {ctaBand.titleLead} <span className="heading-accent">{ctaBand.titleAccent}</span>
          </h2>
          <div className="jt-cta-actions">
            <CapsuleButton variant="light" to={ctaBand.primaryTo}>
              <span>{ctaBand.primaryLabel}</span>
              <ArrowRightIcon />
            </CapsuleButton>
            <CapsuleButton variant="ghost-dark" href={ctaBand.secondaryHref} external>
              <span>{ctaBand.secondaryLabel}</span>
              <ArrowUpRightIcon />
            </CapsuleButton>
          </div>
        </div>
      </section>
    </>
  );
}
