import { useEffect, useState, type FormEvent } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { SITE } from '../../data/site';
import { usePageMeta } from '../../hooks/usePageMeta';
import { HeroStage } from '../../components/HeroStage/HeroStage';
import { CapsuleButton } from '../../components/CapsuleButton/CapsuleButton';
import { ArrowRightIcon } from '../../components/Icons';
import {
  INQUIRY_OPTIONS,
  resolveInitialSubject,
  validateInquiryForm,
  type ContactFormValues
} from './contactLogic';
import './Contact.css';

export function Contact() {
  const { search } = useLocation();
  const isComingSoon = SITE.features.contactComingSoon;

  usePageMeta({
    title: isComingSoon
      ? 'Contact Us — Coming Soon | Jaitraya TechnoLabs'
      : 'Contact Us — Jaitraya TechnoLabs',
    description:
      'Connect with Jaitraya TechnoLabs for custom software, Mulyankan AI pilots, MIRA Workstation deployments, or engineering collaboration.',
    canonicalPath: '/contact',
    noindex: isComingSoon
  });

  const [formState, setFormState] = useState<ContactFormValues>(() => ({
    inquiryType: resolveInitialSubject(search),
    fullName: '',
    phoneNumber: '',
    workEmail: '',
    organization: '',
    message: '',
    ndaConsent: false
  }));
  const [alert, setAlert] = useState<{ type: 'error' | 'success'; text: string } | null>(null);
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    const resolved = resolveInitialSubject(search);
    if (resolved) {
      setFormState((prev) => ({ ...prev, inquiryType: resolved }));
    }
  }, [search]);

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const error = validateInquiryForm(formState);
    if (error) {
      setAlert({ type: 'error', text: error });
      return;
    }

    setSubmitting(true);
    setAlert(null);

    window.setTimeout(() => {
      setSubmitting(false);
      setAlert({
        type: 'success',
        text: 'Thank you. Your inquiry has been logged for direct review by our engineering team.'
      });
      setFormState({
        inquiryType: '',
        fullName: '',
        phoneNumber: '',
        workEmail: '',
        organization: '',
        message: '',
        ndaConsent: false
      });
    }, 550);
  }

  return (
    <>
      <HeroStage
        routeKey="/contact"
        eyebrow={isComingSoon ? 'Contact · Launching Soon' : "Let's Talk · Direct Desk"}
        titleLead={isComingSoon ? 'Direct Inquiry Desk' : 'Tell us what you'}
        titleMuted={isComingSoon ? 'Coming Soon.' : 'want to build.'}
        subtitle={
          isComingSoon
            ? 'We are finalizing dedicated email channels and project onboarding on jaitrayatech.com. Check back shortly to submit institutional or project inquiries.'
            : 'Want to start a project, request a pilot, or learn more about our platforms? Drop us a message and our team will get back to you soon.'
        }
        railLabel="Status"
        railLinks={[
          {
            label: isComingSoon
              ? 'Coming Soon · jaitrayatech.com'
              : 'Direct Engineering Desk · jaitrayatech.com'
          }
        ]}
        railCenterLabel={SITE.legalName}
        railRightText={`${SITE.region} · Engineering Desk`}
        actions={
          isComingSoon ? (
            <>
              <CapsuleButton variant="light" to="/products">
                <span>Explore Platforms</span>
                <ArrowRightIcon />
              </CapsuleButton>
              <CapsuleButton variant="ghost-dark" to="/">
                <span>Return Home</span>
              </CapsuleButton>
            </>
          ) : (
            <CapsuleButton variant="light" href="#inquiry-form">
              <span>Send Us a Message</span>
              <ArrowRightIcon />
            </CapsuleButton>
          )
        }
      />

      {!isComingSoon ? (
        <section id="inquiry-form" className="jt-section surface-slate" data-header-theme="light">
          <div className="jt-container">
            <div className="reveal-on-scroll contact-header">
              <span className="font-mono-kicker jt-kicker">Let&rsquo;s Talk</span>
              <h2 className="jt-heading-xl">Institutional &amp; Project Inquiries</h2>
              <p className="jt-lead">
                Drop us a message regarding Mulyankan AI, MIRA Workstation, custom software, mobile/web apps, or partnerships.
              </p>
            </div>

            <div className="contact-grid">
              <div className="contact-form-col reveal-on-scroll reveal-left">
                <div className="contact-card">
                  <div>
                    <div className="contact-card-head">
                      <h3 className="contact-card-title">Send Us a Message</h3>
                      <p className="contact-card-sub">
                        Share your goals or timeline and an engineer will follow up directly.
                      </p>
                    </div>

                    {alert ? (
                      <div
                        id="form-alert"
                        role="alert"
                        className={`contact-alert ${alert.type === 'error' ? 'is-error' : 'is-success'}`}
                      >
                        {alert.text}
                      </div>
                    ) : null}

                    <form id="contact-form" className="contact-form" onSubmit={handleSubmit} noValidate>
                      <div>
                        <label htmlFor="inquiryType" className="contact-label">
                          Subject of Inquiry <span className="contact-required">*</span>
                        </label>
                        <div className="contact-select-wrap">
                          <select
                            id="inquiryType"
                            name="inquiryType"
                            className="contact-select"
                            value={formState.inquiryType}
                            onChange={(e) => setFormState({ ...formState, inquiryType: e.target.value })}
                          >
                            <option value="" disabled>
                              I&rsquo;m interested in&hellip;
                            </option>
                            {INQUIRY_OPTIONS.map((opt) => (
                              <option key={opt.value} value={opt.value}>
                                {opt.label}
                              </option>
                            ))}
                          </select>
                          <svg className="contact-select-arrow" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                            <polyline points="6 9 12 15 18 9" />
                          </svg>
                        </div>
                      </div>

                      <div className="contact-field-row">
                        <div>
                          <label htmlFor="fullName" className="contact-label">
                            Full Name <span className="contact-required">*</span>
                          </label>
                          <input
                            id="fullName"
                            name="fullName"
                            type="text"
                            className="contact-input"
                            placeholder="Your full name"
                            value={formState.fullName}
                            onChange={(e) => setFormState({ ...formState, fullName: e.target.value })}
                            required
                          />
                        </div>
                        <div>
                          <label htmlFor="phoneNumber" className="contact-label">
                            Phone / Mobile <span className="contact-optional">(Optional)</span>
                          </label>
                          <input
                            id="phoneNumber"
                            name="phoneNumber"
                            type="tel"
                            className="contact-input"
                            placeholder="+91 ..."
                            value={formState.phoneNumber}
                            onChange={(e) => setFormState({ ...formState, phoneNumber: e.target.value })}
                          />
                        </div>
                      </div>

                      <div className="contact-field-row">
                        <div>
                          <label htmlFor="workEmail" className="contact-label">
                            Work Email <span className="contact-required">*</span>
                          </label>
                          <input
                            id="workEmail"
                            name="workEmail"
                            type="email"
                            className="contact-input"
                            placeholder="name@institution.org"
                            value={formState.workEmail}
                            onChange={(e) => setFormState({ ...formState, workEmail: e.target.value })}
                            required
                          />
                        </div>
                        <div>
                          <label htmlFor="organization" className="contact-label">
                            Organization / University <span className="contact-required">*</span>
                          </label>
                          <input
                            id="organization"
                            name="organization"
                            type="text"
                            className="contact-input"
                            placeholder="Institution or company name"
                            value={formState.organization}
                            onChange={(e) => setFormState({ ...formState, organization: e.target.value })}
                            required
                          />
                        </div>
                      </div>

                      <div>
                        <label htmlFor="message" className="contact-label">
                          Message &amp; Context <span className="contact-required">*</span>
                        </label>
                        <textarea
                          id="message"
                          name="message"
                          rows={4}
                          className="contact-textarea"
                          placeholder="Brief outline of requirements, timeline, or goals..."
                          value={formState.message}
                          onChange={(e) => setFormState({ ...formState, message: e.target.value })}
                          required
                        />
                      </div>

                      <div className="contact-nda-row">
                        <input
                          id="ndaConsent"
                          name="ndaConsent"
                          type="checkbox"
                          checked={formState.ndaConsent}
                          onChange={(e) => setFormState({ ...formState, ndaConsent: e.target.checked })}
                        />
                        <label htmlFor="ndaConsent">
                          Request a bilateral Non-Disclosure Agreement (NDA) prior to technical exchange.
                        </label>
                      </div>

                      <div className="contact-submit-row">
                        <CapsuleButton id="submit-btn" variant="ink" size="sm" type="submit">
                          <span>{submitting ? 'Sending...' : 'Send Inquiry'}</span>
                          <ArrowRightIcon />
                        </CapsuleButton>
                        <span className="contact-sla-note">
                          Direct engineering review &middot; Response within 1 business day.
                        </span>
                      </div>
                    </form>
                  </div>
                </div>
              </div>

              <div className="contact-info-col reveal-on-scroll reveal-right">
                <div className="contact-card">
                  <div>
                    <div className="contact-card-head">
                      <span className="font-mono-kicker desk-pill">Direct Desk</span>
                      <h3 className="contact-card-title">Direct Engineering Access</h3>
                      <p className="contact-card-sub">
                        Speak directly with our team for Mulyankan AI pilots, offline MIRA workstations, and custom engineering projects.
                      </p>
                    </div>

                    <div className="desk-list">
                      <div className="desk-item">
                        <div className="desk-icon">
                          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
                            <rect x="2" y="4" width="20" height="16" rx="2" />
                            <path d="M22 6l-10 7L2 6" />
                          </svg>
                        </div>
                        <div>
                          <div className="desk-label">Electronic Mail</div>
                          <a href={`mailto:${SITE.email}`} className="desk-link">
                            {SITE.email}
                          </a>
                        </div>
                      </div>

                      <div className="desk-item">
                        <div className="desk-icon">
                          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
                            <rect x="3" y="3" width="18" height="18" rx="2" />
                            <path d="M9 3v18" />
                          </svg>
                        </div>
                        <div>
                          <div className="desk-label">Flagship Platforms</div>
                          <div className="desk-value">
                            <Link to="/products#mulyankan-deep-dive" className="desk-link">
                              Mulyankan AI
                            </Link>
                            <span style={{ marginInline: '0.4rem', color: 'var(--jt-border-strong)' }}>&middot;</span>
                            <Link to="/products#mira-deep-dive" className="desk-link">
                              MIRA Workstation
                            </Link>
                          </div>
                        </div>
                      </div>

                      <div className="desk-item">
                        <div className="desk-icon">
                          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
                            <polyline points="16 18 22 12 16 6" />
                            <polyline points="8 6 2 12 8 18" />
                          </svg>
                        </div>
                        <div>
                          <div className="desk-label">Delivery Scope</div>
                          <div className="desk-value">Custom Software · Mobile &amp; Web · Robotics · Applied AI</div>
                        </div>
                      </div>

                      <div className="desk-item">
                        <div className="desk-icon">
                          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
                            <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
                            <circle cx="12" cy="10" r="3" />
                          </svg>
                        </div>
                        <div>
                          <div className="desk-label">Entity &amp; Region</div>
                          <div className="desk-value">
                            {SITE.legalName} &middot; {SITE.region}
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="desk-assurance">
                    <div className="font-mono-kicker desk-assurance-title">Confidentiality Assurance</div>
                    <p className="desk-assurance-copy">
                      All project briefs stay confidential, reviewed directly by our engineering team, and never shared externally.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      ) : null}
    </>
  );
}
