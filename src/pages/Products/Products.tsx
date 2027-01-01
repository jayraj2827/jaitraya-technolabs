import { Link } from 'react-router-dom';
import { usePageMeta } from '../../hooks/usePageMeta';
import { HeroStage } from '../../components/HeroStage/HeroStage';
import { CapsuleButton } from '../../components/CapsuleButton/CapsuleButton';
import { ArrowDownIcon, ArrowRightIcon, ArrowUpRightIcon } from '../../components/Icons';
import {
  PRODUCTS_DATA,
  type FeatureIconKey,
  type FlagshipProductData
} from './productsData';
import './Products.css';

function FeatureIcon({ name }: { name: FeatureIconKey }) {
  const props = {
    width: 18,
    height: 18,
    viewBox: '0 0 24 24',
    fill: 'none',
    stroke: 'currentColor',
    strokeWidth: 1.7,
    strokeLinecap: 'round' as const,
    strokeLinejoin: 'round' as const,
    'aria-hidden': true
  };

  switch (name) {
    case 'insights':
      return (
        <svg {...props}>
          <path d="M9 18h6" />
          <path d="M10 22h4" />
          <path d="M12 2a7 7 0 0 0-4 12.7c.6.5 1 1.2 1 2v.3h6v-.3c0-.8.4-1.5 1-2A7 7 0 0 0 12 2z" />
        </svg>
      );
    case 'moderation':
      return (
        <svg {...props}>
          <path d="M9 11l3 3L22 4" />
          <path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11" />
        </svg>
      );
    case 'analytics':
      return (
        <svg {...props}>
          <path d="M3 3v18h18" />
          <path d="M7 16v-4" />
          <path d="M12 16V9" />
          <path d="M17 16v-7" />
        </svg>
      );
    case 'ocr':
      return (
        <svg {...props}>
          <path d="M3 7V5a2 2 0 0 1 2-2h2" />
          <path d="M17 3h2a2 2 0 0 1 2 2v2" />
          <path d="M21 17v2a2 2 0 0 1-2 2h-2" />
          <path d="M7 21H5a2 2 0 0 1-2-2v-2" />
          <path d="M7 12h10" />
          <path d="M7 8h6" />
          <path d="M7 16h8" />
        </svg>
      );
    case 'document':
      return (
        <svg {...props}>
          <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
          <polyline points="14 2 14 8 20 8" />
          <path d="M8 13h8" />
          <path d="M8 17h5" />
        </svg>
      );
    case 'bank':
      return (
        <svg {...props}>
          <ellipse cx="12" cy="5" rx="8" ry="3" />
          <path d="M4 5v6c0 1.66 3.58 3 8 3s8-1.34 8-3V5" />
          <path d="M4 11v6c0 1.66 3.58 3 8 3s8-1.34 8-3v-6" />
        </svg>
      );
    case 'clipboard':
      return (
        <svg {...props}>
          <rect x="8" y="2" width="8" height="4" rx="1" />
          <path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2" />
          <path d="M9 14l2 2 4-4" />
        </svg>
      );
    case 'users':
      return (
        <svg {...props}>
          <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
          <circle cx="9" cy="7" r="4" />
          <path d="M22 21v-2a4 4 0 0 0-3-3.87" />
          <path d="M16 3.13a4 4 0 0 1 0 7.75" />
        </svg>
      );
    case 'offline':
      return (
        <svg {...props}>
          <path d="M1 1l22 22" />
          <path d="M16.72 11.06A10.94 10.94 0 0 1 19 12.55" />
          <path d="M5 12.55a10.94 10.94 0 0 1 5.17-2.39" />
          <path d="M10.71 5.05A16 16 0 0 1 22.58 9" />
          <path d="M1.42 9a15.91 15.91 0 0 1 4.7-2.88" />
          <path d="M8.53 16.11a6 6 0 0 1 6.95 0" />
          <line x1="12" y1="20" x2="12.01" y2="20" />
        </svg>
      );
    case 'search':
      return (
        <svg {...props}>
          <circle cx="11" cy="11" r="7" />
          <path d="M21 21l-4.35-4.35" />
        </svg>
      );
    case 'layers':
      return (
        <svg {...props}>
          <polygon points="12 2 2 7 12 12 22 7 12 2" />
          <polyline points="2 17 12 22 22 17" />
          <polyline points="2 12 12 17 22 12" />
        </svg>
      );
    case 'shield':
      return (
        <svg {...props}>
          <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
          <path d="M9 12l2 2 4-4" />
        </svg>
      );
  }
}

function FlagshipProductBand({
  product,
  surface
}: {
  product: FlagshipProductData;
  surface: 'paper' | 'slate';
}) {
  return (
    <section
      id={product.id}
      className={`pd-band surface-${surface}`}
      data-header-theme="light"
    >
      <div className="jt-container">
        <div className="pd-layout">
          {/* Sticky Editorial Summary Rail (Uniform Left Column) */}
          <div className="pd-rail">
            <div className="pd-meta-row">
              <span className="pd-index">{product.index}</span>
              <span className="pd-meta-sep" aria-hidden="true" />
              <span className={`pd-status is-${product.statusTone}`}>
                <span className="pd-status-dot" aria-hidden="true" />
                {product.statusLabel}
              </span>
            </div>

            <div className="pd-brand-header">
              <div
                className={`pd-mark-tile${product.iconSurface === 'light-tile' ? ' is-light' : ' is-dark-squircle'}`}
              >
                <img
                  src={product.icon}
                  alt={`${product.name}${product.nameAccent ? ` ${product.nameAccent}` : ''}`}
                />
              </div>
              <div className="pd-brand-copy">
                <h2 className="pd-title">
                  {product.name}
                  {product.nameAccent ? (
                    <>
                      {' '}
                      <span className={product.id === 'mulyankan' ? 'pd-accent-mulyankan' : undefined}>
                        {product.nameAccent}
                      </span>
                    </>
                  ) : null}
                </h2>
                <p className="pd-tagline">{product.tagline}</p>
              </div>
            </div>

            <p className="pd-description">{product.description}</p>

            <div className="pd-actions">
              <CapsuleButton
                variant="ink"
                size="sm"
                href={product.primaryCta.href}
                to={product.primaryCta.to}
                external={product.primaryCta.external}
              >
                <span>{product.primaryCta.label}</span>
                {product.primaryCta.external ? <ArrowUpRightIcon /> : <ArrowRightIcon />}
              </CapsuleButton>

              {product.secondaryCta ? (
                <Link to={product.secondaryCta.to} className="pd-secondary-link">
                  <span>{product.secondaryCta.label}</span>
                  <ArrowRightIcon />
                </Link>
              ) : null}
            </div>
          </div>

          {/* Structured Architectural Panel (Uniform Right Column) */}
          <div className="pd-panel-wrap">
            <div className={`pd-panel${surface === 'slate' ? ' is-on-slate' : ''}`}>
              {product.ledger.length > 0 ? (
                <div className="pd-ledger">
                  {product.ledger.map((item) => (
                    <div key={item.label} className="pd-ledger-cell">
                      <div className="pd-ledger-value">{item.value}</div>
                      <div className="pd-ledger-label">{item.label}</div>
                      <div className="pd-ledger-sub">{item.sublabel}</div>
                    </div>
                  ))}
                </div>
              ) : null}

              {product.notice ? (
                <div className="pd-notice" role="note">
                  <svg
                    width="16"
                    height="16"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <circle cx="12" cy="12" r="10" />
                    <line x1="12" y1="16" x2="12" y2="12" />
                    <line x1="12" y1="8" x2="12.01" y2="8" />
                  </svg>
                  <span>{product.notice}</span>
                </div>
              ) : null}

              <div className="pd-cap-grid">
                {product.highlights.map((item) => (
                  <div key={item.title} className="pd-cap-cell">
                    <div className="pd-cap-icon">
                      <FeatureIcon name={item.icon} />
                    </div>
                    <h3 className="pd-cap-title">{item.title}</h3>
                    <p className="pd-cap-desc">{item.desc}</p>
                  </div>
                ))}
              </div>

              <dl className="pd-spec-strip">
                {product.specs.map((spec) => (
                  <div key={spec.label} className="pd-spec-item">
                    <dt className="pd-spec-key">{spec.label}</dt>
                    <dd className="pd-spec-val">
                      {spec.href ? (
                        <a
                          href={spec.href}
                          target={spec.external ? '_blank' : undefined}
                          rel={spec.external ? 'noopener noreferrer' : undefined}
                          className="pd-spec-link"
                        >
                          {spec.value}
                        </a>
                      ) : (
                        spec.value
                      )}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export function Products() {
  usePageMeta(PRODUCTS_DATA.meta);
  const { indexBar, flagships, configurableIntro, configurableProducts, ctaBand } = PRODUCTS_DATA;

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
              <span>Explore Mulyankan AI</span>
              <ArrowDownIcon />
            </CapsuleButton>
            <CapsuleButton variant="ghost-dark" scrollTo="platforms">
              <span>Business Platforms</span>
            </CapsuleButton>
          </>
        }
      />

      {/* Quick-Jump Product Suite Index */}
      <nav
        className="pd-index-bar"
        aria-label="Product Catalog Index"
        data-header-theme="light"
      >
        <div className="jt-container">
          <div className="pd-index-grid">
            {indexBar.map((entry) => (
              <a key={entry.href} href={entry.href} className="pd-index-item">
                <span className="pd-index-num">{entry.index}</span>
                <span className="pd-index-copy">
                  <span className="pd-index-name">{entry.name}</span>
                  <span className={`pd-index-meta is-${entry.tone}`}>
                    {entry.tone !== 'neutral' ? (
                      <span className="pd-status-dot" aria-hidden="true" />
                    ) : null}
                    {entry.meta}
                  </span>
                </span>
              </a>
            ))}
          </div>
        </div>
      </nav>

      {/* Flagship Product Suite (01–03) */}
      {flagships.map((product, idx) => (
        <FlagshipProductBand
          key={product.id}
          product={product}
          surface={idx % 2 === 0 ? 'paper' : 'slate'}
        />
      ))}

      {/* Section 04: Configurable Business Platforms */}
      <section id="platforms" className="pd-band surface-slate" data-header-theme="light">
        <div className="jt-container">
          <div className="pd-platforms-header">
            <div className="pd-meta-row is-centered">
              <span className="pd-index">{configurableIntro.index}</span>
              <span className="pd-meta-sep" aria-hidden="true" />
              <span className="pd-kicker-text">{configurableIntro.kicker}</span>
            </div>
            <h2 className="pd-section-title">
              {configurableIntro.titleLead}{' '}
              <span>{configurableIntro.titleAccent}</span>
            </h2>
            <p className="pd-section-subtitle">{configurableIntro.subtitle}</p>
          </div>

          <div className="pd-platform-rows">
            {configurableProducts.map((item) => {
              const isImgLeft = item.imagePosition === 'left';
              return (
                <article
                  key={item.id}
                  id={item.id}
                  className={`pd-platform-row${isImgLeft ? ' is-img-left' : ''}`}
                >
                  <div className="pd-platform-copy">
                    <div className="pd-platform-tag">
                      <span>{item.index}</span>
                      <span className="pd-meta-sep" aria-hidden="true" />
                      <span>{item.tag}</span>
                    </div>
                    <h3 className="pd-platform-title">{item.title}</h3>
                    <p className="pd-platform-desc">{item.description}</p>

                    <ul className="pd-check-grid">
                      {item.features.map((feat) => (
                        <li key={feat} className="pd-check-item">
                          <svg
                            width="16"
                            height="16"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="2.2"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            aria-hidden="true"
                          >
                            <polyline points="20 6 9 17 4 12" />
                          </svg>
                          <span>{feat}</span>
                        </li>
                      ))}
                    </ul>

                    <Link
                      to={`/contact?inquiryType=${item.inquiryType}`}
                      className="pd-secondary-link is-prominent"
                    >
                      <span>Learn More</span>
                      <ArrowRightIcon />
                    </Link>
                  </div>

                  <div className="pd-platform-media">
                    <div className="pd-media-stage">
                      <img src={item.image} alt={item.imageAlt} loading="lazy" />
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* Minimal Dark CTA Band */}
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
