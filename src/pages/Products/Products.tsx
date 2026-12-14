import { Link } from 'react-router-dom';
import { SITE } from '../../data/site';
import { usePageMeta } from '../../hooks/usePageMeta';
import { HeroStage } from '../../components/HeroStage/HeroStage';
import { CapsuleButton } from '../../components/CapsuleButton/CapsuleButton';
import { ArrowDownIcon, ArrowRightIcon, ArrowUpRightIcon } from '../../components/Icons';
import { PRODUCTS_DATA } from './productsData';
import './Products.css';

export function Products() {
  usePageMeta(PRODUCTS_DATA.meta);
  const { mulyankan, mira, configurableIntro, configurableProducts, ctaBand } = PRODUCTS_DATA;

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
            <CapsuleButton variant="light" href="#mulyankan-deep-dive">
              <span>Mulyankan AI</span>
              <ArrowDownIcon />
            </CapsuleButton>
            <CapsuleButton variant="ghost-dark" href="#configurable-platforms">
              <span>Business Platforms</span>
            </CapsuleButton>
          </>
        }
      />

      {/* Product 01: Mulyankan AI */}
      <section id={mulyankan.id} className="jt-section surface-paper" data-header-theme="light">
        <div className="jt-container">
          <div className="jt-split-12">
            <div className="jt-span-7">
              <div className="reveal-rows">
                <span className="font-mono-kicker jt-kicker">{mulyankan.badge}</span>

                <div className="product-header-lockup">
                  <img src={mulyankan.icon} alt={`${mulyankan.name} ${mulyankan.nameAccent}`} className="product-icon-box" />
                  <div>
                    <h2 className="jt-heading-xl" style={{ marginBottom: 0 }}>
                      {mulyankan.name} <span className="heading-accent">{mulyankan.nameAccent}</span>
                    </h2>
                    <span className="product-subtag">{mulyankan.tagline}</span>
                  </div>
                </div>

                <p className="jt-lead" style={{ maxWidth: '42rem' }}>
                  {mulyankan.description}
                </p>
              </div>

              <div className="jt-divide-list product-spec-list reveal-rows">
                {mulyankan.highlights.map((item) => (
                  <div key={item.title} className="jt-divide-item product-spec-row">
                    <span className="product-spec-title">{item.title}</span>
                    <span className="product-spec-desc">{item.desc}</span>
                  </div>
                ))}
              </div>

              <div className="product-actions reveal-rows">
                <CapsuleButton variant="ink" size="sm" href={SITE.mulyankanUrl} external>
                  <span>Launch Portal ({SITE.mulyankanDisplayHost})</span>
                  <ArrowUpRightIcon />
                </CapsuleButton>
                <CapsuleButton variant="ghost-light" size="sm" to="/mulyankan-ai">
                  <span>Full Overview</span>
                  <ArrowRightIcon />
                </CapsuleButton>
              </div>
            </div>

            <div className="jt-span-5 reveal-on-scroll reveal-right metrics-card is-slate">
              <span className="font-mono-kicker" style={{ color: 'var(--jt-ink-subtle)', display: 'block', marginBottom: '1.5rem' }}>
                Validated Metrics &amp; Execution
              </span>

              <div className="metrics-stack reveal-rows">
                {mulyankan.metrics.map((m) => (
                  <div key={m.label}>
                    <div className={`metric-big-val${m.cobalt ? ' is-cobalt' : ''}`}>{m.value}</div>
                    <div className="font-mono-kicker metric-big-label">{m.label}</div>
                  </div>
                ))}
              </div>

              <dl className="spec-dl reveal-rows">
                {mulyankan.specs.map((spec) => (
                  <div key={spec.key} className="spec-dl-row">
                    <dt className="font-mono-kicker">{spec.key}</dt>
                    <dd>{spec.val}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </div>
      </section>

      {/* Product 02: MIRA Workstation */}
      <section id={mira.id} className="jt-section surface-slate" data-header-theme="light">
        <div className="jt-container">
          <div className="jt-split-12">
            <div className="jt-span-5 jt-order-1 reveal-on-scroll reveal-left metrics-card is-white">
              <span className="font-mono-kicker" style={{ color: 'var(--jt-ink-subtle)', display: 'block', marginBottom: '1.5rem' }}>
                Validated Metrics &amp; Execution
              </span>

              <div className="metrics-stack reveal-rows">
                {mira.metrics.map((m) => (
                  <div key={m.label}>
                    <div className={`metric-big-val${m.cobalt ? ' is-cobalt' : ''}`}>{m.value}</div>
                    <div className="font-mono-kicker metric-big-label">{m.label}</div>
                  </div>
                ))}
              </div>

              <dl className="spec-dl reveal-rows">
                {mira.specs.map((spec) => (
                  <div key={spec.key} className="spec-dl-row">
                    <dt className="font-mono-kicker">{spec.key}</dt>
                    <dd>{spec.val}</dd>
                  </div>
                ))}
              </dl>
            </div>

            <div className="jt-span-7 jt-order-2">
              <div className="reveal-rows">
                <span className="font-mono-kicker jt-kicker">{mira.badge}</span>

                <div className="product-header-lockup">
                  <img src={mira.icon} alt={`${mira.name} ${mira.nameAccent}`} className="product-icon-box is-dark" />
                  <div>
                    <h2 className="jt-heading-xl" style={{ marginBottom: 0 }}>
                      {mira.name} <span className="heading-accent">{mira.nameAccent}</span>
                    </h2>
                    <span className="product-subtag">{mira.tagline}</span>
                  </div>
                </div>

                <p className="jt-lead" style={{ maxWidth: '42rem' }}>
                  {mira.description}
                </p>
              </div>

              <div className="jt-divide-list product-spec-list reveal-rows">
                {mira.highlights.map((item) => (
                  <div key={item.title} className="jt-divide-item product-spec-row">
                    <span className="product-spec-title">{item.title}</span>
                    <span className="product-spec-desc">{item.desc}</span>
                  </div>
                ))}
              </div>

              <div className="product-actions reveal-rows">
                <CapsuleButton variant="ink" size="sm" to="/contact?product=mira">
                  <span>Request Workstation Pilot</span>
                  <ArrowRightIcon />
                </CapsuleButton>
                <CapsuleButton variant="ghost-light" size="sm" to="/mira">
                  <span>Full Overview</span>
                  <ArrowRightIcon />
                </CapsuleButton>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section 3: Configurable Platforms (Alternating Left/Right Visual Showcase) */}
      <section id="configurable-platforms" className="jt-section surface-paper" data-header-theme="light">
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
