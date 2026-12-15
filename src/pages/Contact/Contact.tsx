import { useCallback, useEffect, useState, type FormEvent } from 'react';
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

const EMPTY_FORM: ContactFormValues = {
  inquiryType: '',
  fullName: '',
  phoneNumber: '',
  workEmail: '',
  organization: '',
  message: '',
  ndaConsent: false,
  captchaAnswer: '',
  companyWebsite: ''
};

export function Contact() {
  const { search } = useLocation();
  const isComingSoon = SITE.features.contactComingSoon;

  usePageMeta({
    title: isComingSoon
      ? 'Contact Us — Coming Soon | Jaitraya TechnoLabs LLP'
      : 'Contact Us — Jaitraya TechnoLabs LLP',
    description:
      'Connect with Jaitraya TechnoLabs LLP for custom software, Mulyankan AI pilots, MIRA Workstation deployments, or engineering collaboration.',
    canonicalPath: '/contact',
    noindex: isComingSoon
  });

  const [formState, setFormState] = useState<ContactFormValues>(() => ({
    ...EMPTY_FORM,
    inquiryType: resolveInitialSubject(search)
  }));
  const [alert, setAlert] = useState<{ type: 'error' | 'success'; text: string } | null>(null);
  const [submitting, setSubmitting] = useState(false);

  const [captchaToken, setCaptchaToken] = useState('');
  const [captchaImage, setCaptchaImage] = useState('');
  const [captchaLoading, setCaptchaLoading] = useState(false);
  const [captchaError, setCaptchaError] = useState('');

  const loadCaptcha = useCallback(async () => {
    setCaptchaLoading(true);
    setCaptchaError('');
    try {
      const res = await fetch('/api/captcha', { method: 'GET', cache: 'no-store' });
      const data = await res.json();
      if (!res.ok || !data?.ok || !data?.token || !data?.imageDataUri) {
        throw new Error(data?.error || 'Could not load security code.');
      }
      setCaptchaToken(data.token);
      setCaptchaImage(data.imageDataUri);
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Verification service unavailable.';
      setCaptchaError(message);
    } finally {
      setCaptchaLoading(false);
    }
  }, []);

  useEffect(() => {
    const resolved = resolveInitialSubject(search);
    if (resolved) {
      setFormState((prev) => ({ ...prev, inquiryType: resolved }));
    }
  }, [search]);

  useEffect(() => {
    if (!isComingSoon) {
      void loadCaptcha();
    }
  }, [isComingSoon, loadCaptcha]);

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (submitting) return;

    const validationError = validateInquiryForm(formState);
    if (validationError) {
      setAlert({ type: 'error', text: validationError });
      return;
    }

    if (!captchaToken) {
      setAlert({ type: 'error', text: 'Security code is still loading. Please refresh the code.' });
      void loadCaptcha();
      return;
    }

    setSubmitting(true);
    setAlert(null);

    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          inquiryType: formState.inquiryType,
          fullName: formState.fullName,
          phoneNumber: formState.phoneNumber,
          workEmail: formState.workEmail,
          organization: formState.organization,
          message: formState.message,
          ndaConsent: formState.ndaConsent,
          captchaToken,
          captchaAnswer: formState.captchaAnswer,
          companyWebsite: formState.companyWebsite
        })
      });

      const data = await res.json().catch(() => ({ ok: false, error: 'Unexpected server response.' }));

      if (!res.ok || !data.ok) {
        setAlert({
          type: 'error',
          text: data.error || 'Unable to send inquiry right now. Please try again.'
        });
        setFormState((prev) => ({ ...prev, captchaAnswer: '' }));
        void loadCaptcha();
        return;
      }

      setAlert({
        type: 'success',
        text: data.message || 'Thank you. Your inquiry has been sent directly to our team.'
      });
      setFormState({ ...EMPTY_FORM });
      void loadCaptcha();
    } catch {
      setAlert({
        type: 'error',
        text: `Unable to reach the inquiry server. Please email us directly at ${SITE.email}.`
      });
    } finally {
      setSubmitting(false);
    }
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
            <CapsuleButton variant="light" scrollTo="inquiry-form">
              <span>Send Us a Message</span>
              <ArrowRightIcon />
            </CapsuleButton>
          )
        }
      />

      {!isComingSoon ? (
        <section id="inquiry-form" className="jt-section surface-slate" data-header-theme="light">
          <div className="jt-container">
            <div className="reveal-rows contact-header">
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
                      {/* Silent honeypot trap for automated bots */}
                      <div className="contact-hp-field" aria-hidden="true">
                        <label htmlFor="companyWebsite">Leave this field empty</label>
                        <input
                          id="companyWebsite"
                          name="companyWebsite"
                          type="text"
                          tabIndex={-1}
                          autoComplete="new-password"
                          value={formState.companyWebsite}
                          onChange={(e) => setFormState({ ...formState, companyWebsite: e.target.value })}
                        />
                      </div>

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

                      {/* Custom Self-Hosted Vector CAPTCHA */}
                      <div className="contact-captcha-box">
                        <div className="contact-captcha-head">
                          <label htmlFor="captchaAnswer" className="contact-label" style={{ marginBottom: 0 }}>
                            Security Verification <span className="contact-required">*</span>
                          </label>
                          <button
                            type="button"
                            className="contact-captcha-refresh"
                            onClick={() => void loadCaptcha()}
                            disabled={captchaLoading}
                          >
                            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                              <polyline points="23 4 23 10 17 10" />
                              <path d="M20.49 15a9 9 0 1 1-2.12-9.36L23 10" />
                            </svg>
                            <span>{captchaLoading ? 'Refreshing...' : 'New Code'}</span>
                          </button>
                        </div>

                        <div className="contact-captcha-row">
                          <div className="contact-captcha-stage">
                            {captchaImage ? (
                              <img
                                src={captchaImage}
                                alt="Security verification code"
                                className="contact-captcha-img"
                              />
                            ) : (
                              <span className="contact-captcha-placeholder">
                                {captchaError || (captchaLoading ? 'Loading code...' : 'Click New Code')}
                              </span>
                            )}
                          </div>

                          <input
                            id="captchaAnswer"
                            name="captchaAnswer"
                            type="text"
                            maxLength={6}
                            autoComplete="off"
                            spellCheck={false}
                            className="contact-input contact-captcha-input"
                            placeholder="Enter 6-char code"
                            value={formState.captchaAnswer}
                            onChange={(e) =>
                              setFormState({
                                ...formState,
                                captchaAnswer: e.target.value.toUpperCase().replace(/[^A-Z0-9]/g, '')
                              })
                            }
                            required
                          />
                        </div>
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
                        <CapsuleButton id="submit-btn" variant="ink" size="sm" type="submit" disabled={submitting}>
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

                    <div className="desk-list reveal-rows">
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
                            <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
                          </svg>
                        </div>
                        <div>
                          <div className="desk-label">Phone / Direct Line</div>
                          <a href={SITE.phoneHref} className="desk-link">
                            {SITE.phoneDisplay}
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
                            <Link to="/products" state={{ scrollTo: 'mulyankan' }} className="desk-link">
                              Mulyankan AI
                            </Link>
                            <span style={{ marginInline: '0.4rem', color: 'var(--jt-border-strong)' }}>&middot;</span>
                            <Link to="/products" state={{ scrollTo: 'mira' }} className="desk-link">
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
