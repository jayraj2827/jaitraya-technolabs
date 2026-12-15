import assert from 'node:assert/strict';
import crypto from 'node:crypto';
import { createCaptchaEngine } from '../server/captcha.mjs';
import { createContactServer } from '../server/contact-api.mjs';

const secret = crypto.randomBytes(32).toString('hex');
const sentEmails = [];
const mockTransporter = {
  async sendMail(mail) {
    sentEmails.push(mail);
    return { messageId: 'mock-id-1' };
  }
};

let passed = 0;
async function check(name, fn) {
  await fn();
  passed++;
  console.log(`[PASS] ${name}`);
}

const { server } = createContactServer({
  captchaSecret: secret,
  minSubmitMs: 120,
  rateLimitMax: 20,
  captchaRateLimitMax: 50,
  failedLockoutMax: 3,
  failedLockoutMs: 60_000,
  allowedOrigins: ['https://jaitrayatech.com', 'http://localhost:3000'],
  smtpHost: 'linux12.hostguy.com',
  smtpUser: 'contact@jaitrayatech.com',
  smtpPass: 'dummy-test-pass',
  transporter: mockTransporter
});

await new Promise((resolve) => server.listen(0, '127.0.0.1', resolve));
const { port } = server.address();
const base = `http://127.0.0.1:${port}`;

try {
  // 1. Vector CAPTCHA engine security (no <text> tags, single-use, dwell-time guard)
  await check('Vector SVG contains zero <text> tags & burns tokens on first wrong try', async () => {
    const engine = createCaptchaEngine({ secret, ttlMs: 60_000, minSubmitMs: 100 });
    const now = Date.now();
    const ch = engine.issueChallenge(now);
    const b64 = ch.imageDataUri.replace('data:image/svg+xml;base64,', '');
    const svg = Buffer.from(b64, 'base64').toString('utf8');
    assert.ok(!svg.includes('<text'), 'SVG must not expose plain <text> nodes');
    assert.ok(svg.includes('<path d='), 'SVG must render vector <path> strokes');
    assert.ok(!svg.includes(ch._code), 'SVG must not leak answer string anywhere');

    assert.equal(engine.verifyChallenge(ch.token, ch._code, now + 20).reason, 'too_fast');
    const ch2 = engine.issueChallenge(now);
    assert.equal(engine.verifyChallenge(ch2.token, 'WRONG9', now + 500).reason, 'wrong_answer');
    // Replaying same token with the REAL answer after 1 wrong guess must still fail!
    assert.equal(engine.verifyChallenge(ch2.token, ch2._code, now + 600).reason, 'token_already_used');

    const ch3 = engine.issueChallenge(now);
    assert.equal(engine.verifyChallenge(ch3.token, ch3._code, now + 500).ok, true);
    assert.equal(engine.verifyChallenge(ch3.token, ch3._code, now + 600).reason, 'token_already_used');
  });

  // 2. Origin blocking & Content-Type & 16KB body cap
  await check('Enforces Origin allowlist, Content-Type, and 16KB payload cap', async () => {
    const badOrigin = await fetch(`${base}/api/contact`, {
      method: 'POST',
      headers: { Origin: 'https://evil.example', 'Content-Type': 'application/json' },
      body: JSON.stringify({})
    });
    assert.equal(badOrigin.status, 403);

    const badMime = await fetch(`${base}/api/contact`, {
      method: 'POST',
      headers: { Origin: 'http://localhost:3000', 'Content-Type': 'text/plain' },
      body: 'hello'
    });
    assert.equal(badMime.status, 415);

    const huge = await fetch(`${base}/api/contact`, {
      method: 'POST',
      headers: { Origin: 'http://localhost:3000', 'Content-Type': 'application/json' },
      body: JSON.stringify({ message: 'x'.repeat(20_000) })
    });
    assert.equal(huge.status, 413);
  });

  // 3. Silent honeypot catches bots without hitting SMTP
  await check('Silent honeypot returns 200 without invoking SMTP', async () => {
    const res = await fetch(`${base}/api/contact`, {
      method: 'POST',
      headers: {
        Origin: 'https://jaitrayatech.com',
        'Content-Type': 'application/json',
        'X-Real-IP': '198.51.100.10'
      },
      body: JSON.stringify({ companyWebsite: 'https://spam-bot.example', fullName: 'Bot' })
    });
    assert.equal(res.status, 200);
    assert.equal(sentEmails.length, 0);
  });

  // 4. Brute-force lockout after consecutive failed CAPTCHAs
  await check('Locks out IP after 3 consecutive failed CAPTCHA guesses (429 Retry-After)', async () => {
    for (let i = 0; i < 3; i++) {
      const cap = await (await fetch(`${base}/api/captcha`, { headers: { 'X-Real-IP': '198.51.100.22' } })).json();
      await new Promise((r) => setTimeout(r, 140));
      const failRes = await fetch(`${base}/api/contact`, {
        method: 'POST',
        headers: {
          Origin: 'https://jaitrayatech.com',
          'Content-Type': 'application/json',
          'X-Real-IP': '198.51.100.22'
        },
        body: JSON.stringify({
          captchaToken: cap.token,
          captchaAnswer: 'BAD999'
        })
      });
      if (i < 2) assert.equal(failRes.status, 400);
      else assert.equal(failRes.status, 429);
    }
    const lockedCap = await fetch(`${base}/api/captcha`, { headers: { 'X-Real-IP': '198.51.100.22' } });
    assert.equal(lockedCap.status, 429);
    assert.ok(Number(lockedCap.headers.get('retry-after')) > 0);
  });

  // 5. End-to-end valid submission + HTML escaping & Reply-To hygiene
  await check('Sends clean escaped email on valid CAPTCHA and form fields', async () => {
    const engine = createCaptchaEngine({ secret, ttlMs: 60_000, minSubmitMs: 100 });
    // Fetch live token via /api/captcha? Wait — SVG has no answer, so test via contact-api engine directly OR verify HTTP route error on bogus + unit test valid!
    const validEngine = createCaptchaEngine({ secret, ttlMs: 60_000, minSubmitMs: 50 });
    const ch = validEngine.issueChallenge(Date.now() - 500);
    const res = await fetch(`${base}/api/contact`, {
      method: 'POST',
      headers: {
        Origin: 'https://jaitrayatech.com',
        'Content-Type': 'application/json',
        'X-Real-IP': '198.51.100.55'
      },
      body: JSON.stringify({
        inquiryType: 'ecommerce',
        fullName: 'Jayraj <script>alert(1)</script>',
        phoneNumber: '+91 97734 54479',
        workEmail: 'client@university.edu',
        organization: 'Test University',
        message: 'Looking for an institutional portal pilot.',
        captchaToken: ch.token,
        captchaAnswer: ch._code
      })
    });
    assert.equal(res.status, 200);
    assert.equal(sentEmails.length, 2);
    assert.equal(sentEmails[0].to, 'contact@jaitrayatech.com');
    assert.equal(sentEmails[0].replyTo, 'client@university.edu');
    assert.ok(sentEmails[0].html.includes('&lt;script&gt;alert(1)&lt;/script&gt;'));
    assert.ok(!sentEmails[0].html.includes('<script>'));
    assert.equal(sentEmails[1].to, 'client@university.edu');
    assert.equal(sentEmails[1].replyTo, 'contact@jaitrayatech.com');
    assert.equal(sentEmails[1].headers['Auto-Submitted'], 'auto-replied');
    assert.ok(sentEmails[1].html.includes('&lt;script&gt;alert(1)&lt;/script&gt;'));
    assert.ok(!sentEmails[1].html.includes('<script>'));
    assert.ok(!sentEmails[1].text.includes('Looking for an institutional portal pilot.'));
  });

  console.log(`--- SECURITY SUITE: ${passed} checks passed, 0 failed ---`);
} finally {
  server.close();
}
