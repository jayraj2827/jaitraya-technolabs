import { Link } from 'react-router-dom';
import { SITE } from '../../data/site';
import './Footer.css';

export function Footer() {
  return (
    <footer className="site-footer" data-header-theme="dark">
      <div className="footer-inner">
        <div className="footer-grid">
          <div className="footer-col-brand reveal-on-scroll">
            <div className="footer-brand-row">
              <img
                src={SITE.logos.headerDark}
                alt={`${SITE.shortName} Logo`}
                className="footer-brand-logo"
              />
              <div>
                <div className="footer-brand-title">{SITE.brandName}</div>
                <div className="footer-brand-tagline">{SITE.tagline}</div>
              </div>
            </div>
            <p className="footer-summary">{SITE.footerSummary}</p>
          </div>

          <div className="footer-col-links reveal-on-scroll reveal-delay-1">
            <span className="font-mono-kicker footer-heading">Platforms</span>
            {SITE.footerPlatforms.map((item) =>
              item.external && item.href ? (
                <a
                  key={item.label}
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="footer-nav-link"
                >
                  {item.label}
                </a>
              ) : (
                <Link
                  key={item.label}
                  to={item.to || '/'}
                  state={item.scrollTo ? { scrollTo: item.scrollTo } : undefined}
                  className="footer-nav-link"
                >
                  {item.label}
                </Link>
              )
            )}
          </div>

          <div className="footer-col-links reveal-on-scroll reveal-delay-2">
            <span className="font-mono-kicker footer-heading">Company</span>
            {SITE.footerCompany.map((item) => (
              <Link key={item.to} to={item.to} className="footer-nav-link">
                {item.label}
              </Link>
            ))}
          </div>
        </div>

        <div className="footer-bottom">
          <div>{SITE.copyright}</div>

          {SITE.features.showLegalLinks ? (
            <div className="footer-legal-row">
              {SITE.footerLegal.map((item) => (
                <Link key={item.to} to={item.to}>
                  {item.label}
                </Link>
              ))}
            </div>
          ) : (
            <div>{SITE.region}</div>
          )}
        </div>
      </div>
    </footer>
  );
}
