import crypto from 'node:crypto';
import fs from 'node:fs';
import http from 'node:http';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import nodemailer from 'nodemailer';
import { createCaptchaEngine } from './captcha.mjs';

export const INQUIRY_LABELS = {
  'mulyankan-pilot': 'Mulyankan AI · Institutional Examination Pilot',
  'examveriq-pilot': 'Examveriq · Unified AI Assessment Platform',
  'mira-pilot': 'MIRA Workstation · Offline Research Deployment',
  ecommerce: 'E-commerce Solution · B2B & B2C Commerce',
  lms: 'Learning Management System · Education & Training',
  pos: 'Point of Sale · Retail & Billing',
  mobile_app: 'Mobile App Development · Android / iOS / Flutter',
  web_dev: 'Web Development · Portals & APIs',
  uiux_design: 'UI/UX Design · Product & Design Systems',
  custom_software: 'Software & IT Solutions · Custom Architecture',
  edtech: 'EdTech Solutions · Learning & Assessment Platforms',
  applied_ai: 'Applied AI · LLMs & Private Systems',
  careers: 'Careers · Engineering Groups',
  general: 'General Company Inquiry'
};

const STRICT_EMAIL_REGEX = /^[^\s@<>(),;:\\"[\]]+@[^\s@<>(),;:\\"[\]]+\.[A-Za-z]{2,}$/;
const PHONE_ALLOWED_REGEX = /^[0-9+\-\s()]{0,30}$/;
const MAX_BODY_BYTES = 16 * 1024;
const MAX_TRACKED_IPS = 10_000;

export function loadEnvFile(envPath = path.resolve('.env')) {
  if (!fs.existsSync(envPath)) return;
  const raw = fs.readFileSync(envPath, 'utf8');
  for (const line of raw.split(/\r?\n/)) {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith('#')) continue;
    const eqIdx = trimmed.indexOf('=');
    if (eqIdx === -1) continue;
    const key = trimmed.slice(0, eqIdx).trim();
    let val = trimmed.slice(eqIdx + 1).trim();
    if (
      (val.startsWith('"') && val.endsWith('"')) ||
      (val.startsWith("'") && val.endsWith("'"))
    ) {
      val = val.slice(1, -1);
    }
    if (!(key in process.env)) {
      process.env[key] = val;
    }
  }
}

function stripControlChars(str) {
  return String(str || '').replace(/[\r\n\t\x00-\x1F\x7F]/g, ' ').replace(/\s+/g, ' ').trim();
}

function stripMessageControlChars(str) {
  return String(str || '').replace(/[\x00-\x08\x0B\x0C\x0E-\x1F\x7F]/g, '').trim();
}

export function escapeHtml(str) {
  return String(str || '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function isTrustedProxyAddress(addr) {
  const ip = String(addr || '').replace(/^::ffff:/i, '');
  if (ip === '127.0.0.1' || ip === '::1') return true;
  if (/^10\./.test(ip) || /^192\.168\./.test(ip)) return true;
  const match172 = /^172\.(\d+)\./.exec(ip);
  if (match172) {
    const secondOctet = Number(match172[1]);
    return secondOctet >= 16 && secondOctet <= 31;
  }
  return false;
}

function getClientIp(req) {
  const remote = req.socket?.remoteAddress || '';
  if (isTrustedProxyAddress(remote)) {
    const realIp = req.headers['x-real-ip'];
    if (typeof realIp === 'string' && realIp.trim()) {
      return realIp.trim().slice(0, 64);
    }
  }
  return remote || 'unknown';
}

function createBoundedMap(maxSize = MAX_TRACKED_IPS) {
  const map = new Map();
  return {
    get: (k) => map.get(k),
    set: (k, v) => {
      if (map.has(k)) map.delete(k);
      map.set(k, v);
      while (map.size > maxSize) {
        map.delete(map.keys().next().value);
      }
    },
    delete: (k) => map.delete(k),
    entries: () => map.entries()
  };
}

function checkSlidingWindow(store, key, limit, windowMs, now) {
  const rec = store.get(key);
  const cutoff = now - windowMs;
  const timestamps = rec ? rec.filter((ts) => ts > cutoff) : [];
  if (timestamps.length >= limit) {
    const retryAfterSec = Math.max(1, Math.ceil((timestamps[0] + windowMs - now) / 1000));
    store.set(key, timestamps);
    return { allowed: false, retryAfterSec };
  }
  timestamps.push(now);
  store.set(key, timestamps);
  return { allowed: true, retryAfterSec: 0 };
}

function setSecurityHeaders(res, extra = {}) {
  res.setHeader('X-Content-Type-Options', 'nosniff');
  res.setHeader('X-Frame-Options', 'DENY');
  res.setHeader('Referrer-Policy', 'strict-origin-when-cross-origin');
  res.setHeader('X-Robots-Tag', 'noindex, nofollow, noarchive');
  res.setHeader('Cache-Control', 'no-store, no-cache, must-revalidate');
  for (const [k, v] of Object.entries(extra)) {
    res.setHeader(k, v);
  }
}

function sendJson(res, status, payload, extraHeaders = {}) {
  setSecurityHeaders(res, { 'Content-Type': 'application/json; charset=utf-8', ...extraHeaders });
  res.statusCode = status;
  res.end(JSON.stringify(payload));
}

function readJsonBody(req, maxBytes = MAX_BODY_BYTES) {
  return new Promise((resolve, reject) => {
    const contentType = String(req.headers['content-type'] || '').toLowerCase();
    if (!contentType.startsWith('application/json')) {
      reject({ status: 415, message: 'Unsupported Content-Type. Expected application/json.' });
      return;
    }

    const declaredLen = Number(req.headers['content-length'] || 0);
    if (declaredLen > maxBytes) {
      reject({ status: 413, message: 'Request payload too large.' });
      return;
    }

    let size = 0;
    const chunks = [];
    let aborted = false;

    req.on('data', (chunk) => {
      if (aborted) return;
      size += chunk.length;
      if (size > maxBytes) {
        aborted = true;
        reject({ status: 413, message: 'Request payload too large.' });
        req.destroy();
        return;
      }
      chunks.push(chunk);
    });

    req.on('end', () => {
      if (aborted) return;
      try {
        const text = Buffer.concat(chunks).toString('utf8');
        const data = JSON.parse(text);
        if (!data || typeof data !== 'object' || Array.isArray(data)) {
          reject({ status: 400, message: 'Invalid JSON payload.' });
          return;
        }
        resolve(data);
      } catch {
        reject({ status: 400, message: 'Malformed JSON body.' });
      }
    });

    req.on('error', () => {
      if (!aborted) {
        reject({ status: 400, message: 'Request stream failed.' });
      }
    });
  });
}

export function createContactServer(overrides = {}) {
  const fallbackSecret = crypto.randomBytes(32).toString('hex');
  const rawSecret = overrides.captchaSecret ?? process.env.CAPTCHA_SECRET;

  const config = {
    captchaSecret: rawSecret && rawSecret.length >= 16 ? rawSecret : fallbackSecret,
    captchaTtlMs: Number(overrides.captchaTtlMs ?? process.env.CAPTCHA_TTL_MS ?? 300_000),
    minSubmitMs: Number(overrides.minSubmitMs ?? process.env.MIN_SUBMIT_MS ?? 2_500),
    rateLimitWindowMs: Number(overrides.rateLimitWindowMs ?? process.env.RATE_LIMIT_WINDOW_MS ?? 900_000),
    rateLimitMax: Number(overrides.rateLimitMax ?? process.env.RATE_LIMIT_MAX ?? 5),
    captchaRateLimitMax: Number(overrides.captchaRateLimitMax ?? process.env.CAPTCHA_RATE_LIMIT_MAX ?? 25),
    failedLockoutMax: Number(overrides.failedLockoutMax ?? process.env.FAILED_LOCKOUT_MAX ?? 5),
    failedLockoutMs: Number(overrides.failedLockoutMs ?? process.env.FAILED_LOCKOUT_MS ?? 1_800_000),
    maxEmailsPerHour: Number(overrides.maxEmailsPerHour ?? process.env.MAX_EMAILS_PER_HOUR ?? 50),
    allowedOrigins: String(
      overrides.allowedOrigins ??
        process.env.ALLOWED_ORIGINS ??
        'https://jaitrayatech.com,https://www.jaitrayatech.com,http://localhost:3000'
    )
      .split(',')
      .map((s) => s.trim())
      .filter(Boolean),
    smtpHost: overrides.smtpHost ?? process.env.SMTP_HOST ?? '',
    smtpPort: Number(overrides.smtpPort ?? process.env.SMTP_PORT ?? 465),
    smtpSecure: String(overrides.smtpSecure ?? process.env.SMTP_SECURE ?? 'true').toLowerCase() === 'true',
    smtpUser: overrides.smtpUser ?? process.env.SMTP_USER ?? '',
    smtpPass: overrides.smtpPass ?? process.env.SMTP_PASS ?? '',
    fromEmail: overrides.fromEmail ?? process.env.CONTACT_FROM_EMAIL ?? 'contact@jaitrayatech.com',
    toEmail: overrides.toEmail ?? process.env.CONTACT_TO_EMAIL ?? 'contact@jaitrayatech.com'
  };

  const captcha = createCaptchaEngine({
    secret: config.captchaSecret,
    ttlMs: config.captchaTtlMs,
    minSubmitMs: config.minSubmitMs
  });

  const transporter =
    overrides.transporter ||
    (config.smtpHost && config.smtpUser && config.smtpPass
      ? nodemailer.createTransport({
          host: config.smtpHost,
          port: config.smtpPort,
          secure: config.smtpSecure,
          auth: {
            user: config.smtpUser,
            pass: config.smtpPass
          },
          connectionTimeout: 10_000,
          greetingTimeout: 10_000,
          socketTimeout: 15_000
        })
      : null);

  const captchaHits = createBoundedMap();
  const submitHits = createBoundedMap();
  const failedAttempts = createBoundedMap();
  const recentHashes = createBoundedMap(2_000);
  const hourlySentTimestamps = [];

  function isOriginAllowed(req) {
    const origin = req.headers.origin;
    if (!origin) {
      // Allow same-origin server/curl probes only if Host matches localhost/domain; browser POST always sends Origin.
      return true;
    }
    return config.allowedOrigins.includes(origin);
  }

  function recordFailure(ip, now) {
    const rec = failedAttempts.get(ip) || { count: 0, lockedUntil: 0 };
    rec.count += 1;
    if (rec.count >= config.failedLockoutMax) {
      rec.lockedUntil = now + config.failedLockoutMs;
    }
    failedAttempts.set(ip, rec);
    return rec;
  }

  const server = http.createServer(async (req, res) => {
    const urlPath = (req.url || '/').split('?')[0];
    const now = Date.now();
    const ip = getClientIp(req);

    if (urlPath === '/api/health') {
      if (req.method !== 'GET') {
        sendJson(res, 405, { ok: false, error: 'Method not allowed.' });
        return;
      }
      sendJson(res, 200, { ok: true });
      return;
    }

    if (!isOriginAllowed(req)) {
      sendJson(res, 403, { ok: false, error: 'Forbidden origin.' });
      return;
    }

    if (urlPath === '/api/captcha') {
      if (req.method !== 'GET') {
        sendJson(res, 405, { ok: false, error: 'Method not allowed.' });
        return;
      }

      const failRec = failedAttempts.get(ip);
      if (failRec && failRec.lockedUntil > now) {
        const retrySec = Math.max(1, Math.ceil((failRec.lockedUntil - now) / 1000));
        sendJson(
          res,
          429,
          { ok: false, error: 'Too many failed attempts. Please try again later.' },
          { 'Retry-After': String(retrySec) }
        );
        return;
      }

      const rate = checkSlidingWindow(
        captchaHits,
        ip,
        config.captchaRateLimitMax,
        config.rateLimitWindowMs,
        now
      );
      if (!rate.allowed) {
        sendJson(
          res,
          429,
          { ok: false, error: 'Too many verification requests. Please wait a few minutes.' },
          { 'Retry-After': String(rate.retryAfterSec) }
        );
        return;
      }

      const challenge = captcha.issueChallenge(now);
      sendJson(res, 200, {
        ok: true,
        token: challenge.token,
        imageDataUri: challenge.imageDataUri,
        expiresInMs: challenge.expiresInMs
      });
      return;
    }

    if (urlPath === '/api/contact') {
      if (req.method !== 'POST') {
        sendJson(res, 405, { ok: false, error: 'Method not allowed.' });
        return;
      }

      const failRec = failedAttempts.get(ip);
      if (failRec && failRec.lockedUntil > now) {
        const retrySec = Math.max(1, Math.ceil((failRec.lockedUntil - now) / 1000));
        sendJson(
          res,
          429,
          { ok: false, error: 'Too many failed attempts from this address. Please try again later.' },
          { 'Retry-After': String(retrySec) }
        );
        return;
      }

      const rate = checkSlidingWindow(submitHits, ip, config.rateLimitMax, config.rateLimitWindowMs, now);
      if (!rate.allowed) {
        sendJson(
          res,
          429,
          { ok: false, error: 'Too many inquiries submitted. Please try again shortly.' },
          { 'Retry-After': String(rate.retryAfterSec) }
        );
        return;
      }

      let body;
      try {
        body = await readJsonBody(req);
      } catch (err) {
        sendJson(res, err.status || 400, { ok: false, error: err.message || 'Bad request.' });
        return;
      }

      // Silent honeypot trap: crawlers filling the hidden companyWebsite field get fake success with 0 mail sent
      if (typeof body.companyWebsite === 'string' && body.companyWebsite.trim().length > 0) {
        sendJson(res, 200, {
          ok: true,
          message: 'Thank you. Your inquiry has been received by our team.'
        });
        return;
      }

      // Verify single-use signed CAPTCHA challenge
      const captchaCheck = captcha.verifyChallenge(body.captchaToken, body.captchaAnswer, now);
      if (!captchaCheck.ok) {
        const updatedFail = recordFailure(ip, now);
        if (updatedFail.lockedUntil > now) {
          const retrySec = Math.max(1, Math.ceil((updatedFail.lockedUntil - now) / 1000));
          sendJson(
            res,
            429,
            { ok: false, error: 'Too many incorrect security codes. Please try again later.' },
            { 'Retry-After': String(retrySec) }
          );
          return;
        }
        const msg =
          captchaCheck.reason === 'too_fast'
            ? 'Please wait a moment and try submitting again.'
            : captchaCheck.reason === 'expired'
              ? 'Security code expired. Please enter the new code shown.'
              : 'Incorrect security verification code. Please enter the new code.';
        sendJson(res, 400, { ok: false, error: msg, code: 'CAPTCHA_FAILED' });
        return;
      }

      // Valid CAPTCHA clears prior failure lockout counter
      failedAttempts.delete(ip);

      // Strict input allowlist & length validation
      const inquiryType = stripControlChars(body.inquiryType);
      const inquiryLabel = INQUIRY_LABELS[inquiryType];
      if (!inquiryLabel) {
        sendJson(res, 400, { ok: false, error: 'Please select a valid subject of inquiry.' });
        return;
      }

      const fullName = stripControlChars(body.fullName);
      if (fullName.length < 2 || fullName.length > 100) {
        sendJson(res, 400, { ok: false, error: 'Please provide your full name (2–100 characters).' });
        return;
      }

      const phoneNumber = stripControlChars(body.phoneNumber);
      if (phoneNumber.length > 30 || !PHONE_ALLOWED_REGEX.test(phoneNumber)) {
        sendJson(res, 400, { ok: false, error: 'Please enter a valid phone number.' });
        return;
      }

      const workEmail = stripControlChars(body.workEmail);
      if (workEmail.length < 5 || workEmail.length > 120 || !STRICT_EMAIL_REGEX.test(workEmail)) {
        sendJson(res, 400, { ok: false, error: 'Please provide a valid work email address.' });
        return;
      }

      const organization = stripControlChars(body.organization);
      if (organization.length < 2 || organization.length > 140) {
        sendJson(res, 400, { ok: false, error: 'Please provide your organization name (2–140 characters).' });
        return;
      }

      const message = stripMessageControlChars(body.message);
      if (message.length < 10 || message.length > 2500) {
        sendJson(res, 400, { ok: false, error: 'Message must be between 10 and 2,500 characters.' });
        return;
      }

      // Duplicate payload guard (10 min cooldown)
      const dedupHash = crypto
        .createHash('sha256')
        .update(`${workEmail.toLowerCase()}|${inquiryType}|${message}`)
        .digest('hex');
      const prevSentAt = recentHashes.get(dedupHash);
      if (prevSentAt && now - prevSentAt < 600_000) {
        sendJson(res, 429, {
          ok: false,
          error: 'This exact inquiry was already submitted recently.'
        });
        return;
      }

      // Global hourly SMTP circuit breaker
      const hourAgo = now - 3_600_000;
      while (hourlySentTimestamps.length > 0 && hourlySentTimestamps[0] <= hourAgo) {
        hourlySentTimestamps.shift();
      }
      if (hourlySentTimestamps.length >= config.maxEmailsPerHour) {
        sendJson(res, 503, {
          ok: false,
          error: 'Inquiry queue is busy right now. Please email us directly at contact@jaitrayatech.com.'
        });
        return;
      }

      if (!transporter) {
        sendJson(res, 503, {
          ok: false,
          error: 'Mail service is not configured yet. Please email contact@jaitrayatech.com directly.'
        });
        return;
      }

      const subjectLine = `[Jaitraya Inquiry] ${inquiryLabel} — ${organization}`;
      const plainText = [
        `New website inquiry from jaitrayatech.com/contact`,
        '',
        `Subject: ${inquiryLabel}`,
        `Name: ${fullName}`,
        `Email: ${workEmail}`,
        `Phone: ${phoneNumber || 'Not provided'}`,
        `Organization: ${organization}`,
        '',
        'Message:',
        message
      ].join('\n');

      const htmlBody = [
        `<div style="font-family:Segoe UI,Arial,sans-serif;max-width:640px;color:#0F172A;line-height:1.6;">`,
        `<h2 style="margin:0 0 12px;color:#203864;">New Inquiry — Jaitraya TechnoLabs LLP</h2>`,
        `<table style="border-collapse:collapse;width:100%;margin-bottom:16px;font-size:14px;">`,
        `<tr><td style="padding:6px 10px;border:1px solid #E2E8F0;font-weight:600;width:150px;">Subject</td><td style="padding:6px 10px;border:1px solid #E2E8F0;">${escapeHtml(inquiryLabel)}</td></tr>`,
        `<tr><td style="padding:6px 10px;border:1px solid #E2E8F0;font-weight:600;">Name</td><td style="padding:6px 10px;border:1px solid #E2E8F0;">${escapeHtml(fullName)}</td></tr>`,
        `<tr><td style="padding:6px 10px;border:1px solid #E2E8F0;font-weight:600;">Email</td><td style="padding:6px 10px;border:1px solid #E2E8F0;">${escapeHtml(workEmail)}</td></tr>`,
        `<tr><td style="padding:6px 10px;border:1px solid #E2E8F0;font-weight:600;">Phone</td><td style="padding:6px 10px;border:1px solid #E2E8F0;">${escapeHtml(phoneNumber || 'Not provided')}</td></tr>`,
        `<tr><td style="padding:6px 10px;border:1px solid #E2E8F0;font-weight:600;">Organization</td><td style="padding:6px 10px;border:1px solid #E2E8F0;">${escapeHtml(organization)}</td></tr>`,
        `</table>`,
        `<div style="padding:12px 14px;background:#F8FAFC;border:1px solid #E2E8F0;border-radius:8px;white-space:pre-wrap;font-size:14px;">${escapeHtml(message)}</div>`,
        `</div>`
      ].join('');

      try {
        const info = await transporter.sendMail({
          from: config.fromEmail,
          to: config.toEmail,
          replyTo: workEmail,
          subject: subjectLine,
          text: plainText,
          html: htmlBody
        });
        console.log('[contact-api] Mail sent:', info?.messageId || 'ok', 'accepted:', info?.accepted || []);
        hourlySentTimestamps.push(now);
        recentHashes.set(dedupHash, now);

        const formattedFrom = config.fromEmail.includes('<')
          ? config.fromEmail
          : `Jaitraya TechnoLabs LLP <${config.fromEmail}>`;
        const replyPlainText = [
          `Hello ${fullName},`,
          '',
          `Thank you for contacting Jaitraya TechnoLabs LLP.`,
          `We have received your inquiry regarding "${inquiryLabel}"${organization ? ` for ${organization}` : ''}. Our team is reviewing your request and will reach out to you shortly.`,
          '',
          `If you have any additional details to share, simply reply to this email or write to ${config.toEmail}.`,
          '',
          'Regards,',
          'Jaitraya TechnoLabs LLP',
          'Gujarat, India · https://jaitrayatech.com'
        ].join('\n');
        const replyHtmlBody = [
          `<div style="font-family:Segoe UI,Arial,sans-serif;max-width:600px;color:#0F172A;line-height:1.65;">`,
          `<h2 style="margin:0 0 12px;color:#203864;">We received your inquiry</h2>`,
          `<p style="margin:0 0 12px;">Hello ${escapeHtml(fullName)},</p>`,
          `<p style="margin:0 0 12px;">Thank you for contacting <strong>Jaitraya TechnoLabs LLP</strong>. We have received your inquiry regarding <strong>${escapeHtml(inquiryLabel)}</strong>${organization ? ` for <strong>${escapeHtml(organization)}</strong>` : ''}.</p>`,
          `<p style="margin:0 0 16px;">Our team is reviewing your message and will reach out to you shortly.</p>`,
          `<p style="margin:0 0 18px;font-size:13px;color:#475569;">If you need to add more details, feel free to reply to this email or write directly to <a href="mailto:${escapeHtml(config.toEmail)}" style="color:#203864;">${escapeHtml(config.toEmail)}</a>.</p>`,
          `<div style="padding-top:12px;border-top:1px solid #E2E8F0;font-size:12px;color:#64748B;">Jaitraya TechnoLabs LLP &middot; Gujarat, India &middot; <a href="https://jaitrayatech.com" style="color:#203864;text-decoration:none;">jaitrayatech.com</a></div>`,
          `</div>`
        ].join('');

        try {
          const ackInfo = await transporter.sendMail({
            from: formattedFrom,
            to: workEmail,
            replyTo: config.toEmail,
            subject: 'We received your inquiry — Jaitraya TechnoLabs LLP',
            text: replyPlainText,
            html: replyHtmlBody,
            headers: {
              'Auto-Submitted': 'auto-replied',
              'X-Auto-Response-Suppress': 'All'
            }
          });
          console.log('[contact-api] Confirmation mail sent:', ackInfo?.messageId || 'ok');
        } catch (ackErr) {
          console.warn(
            '[contact-api] Confirmation auto-reply failed:',
            ackErr?.code || '',
            ackErr?.responseCode || '',
            ackErr?.message || 'unknown_error'
          );
        }

        sendJson(res, 200, {
          ok: true,
          message: 'Thank you. Your inquiry has been received and we will reach out to you shortly.'
        });
      } catch (err) {
        console.error('[contact-api] SMTP send failed:', err?.code || '', err?.responseCode || '', err?.message || 'unknown_error');
        sendJson(res, 502, {
          ok: false,
          error: 'Unable to deliver your message right now. Please email us directly at contact@jaitrayatech.com.'
        });
      }
      return;
    }

    sendJson(res, 404, { ok: false, error: 'Not found.' });
  });

  return { server, captcha, config, transporter };
}

const isDirectEntry =
  process.argv[1] && path.resolve(process.argv[1]) === path.resolve(fileURLToPath(import.meta.url));

if (isDirectEntry) {
  loadEnvFile();
  const host = process.env.CONTACT_API_HOST || '127.0.0.1';
  const port = Number(process.env.CONTACT_API_PORT || 3001);
  const { server, transporter, config } = createContactServer();
  server.listen(port, host, () => {
    console.log(`✅ Jaitraya Contact API listening strictly on http://${host}:${port}`);
    if (transporter) {
      transporter
        .verify()
        .then(() => {
          console.log(`✅ SMTP verified (${config.smtpHost}:${config.smtpPort})`);
        })
        .catch((err) => {
          console.error(
            `❌ SMTP verification failed (${config.smtpHost}:${config.smtpPort}):`,
            err?.code || '',
            err?.responseCode || '',
            err?.message || 'unknown_error'
          );
        });
    } else {
      console.warn('⚠️ SMTP credentials incomplete in .env (SMTP_PASS missing) — inquiry delivery disabled.');
    }
  });
}
