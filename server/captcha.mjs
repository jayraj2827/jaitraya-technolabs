import crypto from 'node:crypto';

const ALPHABET = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
const COLORS = ['#0F172A', '#203864', '#1E293B', '#2B4D8A'];

// Unambiguous uppercase & numeric vector stroke paths on a [0..14] x [0..22] local box.
// Rendered exclusively as <path> geometry (zero <text> tags or ASCII strings in SVG).
const GLYPH_PATHS = {
  A: 'M1 22 L7 1 L13 22 M3.5 14 H10.5',
  B: 'M2 1 V22 M2 1 H8.5 C12 1 12 10.5 8 11 M2 11 H9 C13 11 13 22 9 22 H2',
  C: 'M12 4 C10 1 5 1 2.5 5 C1 8 1 15 2.5 18 C5 22 10 22 12 19',
  D: 'M2 1 V22 M2 1 H7.5 C13 1 13 22 7.5 22 H2',
  E: 'M12 1 H2 V22 H12 M2 11 H10',
  F: 'M12 1 H2 V22 M2 11 H10',
  G: 'M12 4 C10 1 5 1 2.5 5 C1 8 1 15 2.5 18 C5 22 10 22 12 18 V12 H7.5',
  H: 'M2 1 V22 M12 1 V22 M2 11.5 H12',
  J: 'M11 1 V16 C11 22 3 22 2 17',
  K: 'M2 1 V22 M12 1 L2.5 12 L12.5 22',
  L: 'M2 1 V22 H12',
  M: 'M1.5 22 V1 L7 13 L12.5 1 V22',
  N: 'M2 22 V1 L12 22 V1',
  P: 'M2 22 V1 H8.5 C13 1 13 12 8.5 12 H2',
  Q: 'M7 1 C2 1 1.5 6 1.5 11.5 C1.5 17 2 22 7 22 C12 22 12.5 17 12.5 11.5 C12.5 6 12 1 7 1 Z M9 17 L13.5 23',
  R: 'M2 22 V1 H8.5 C13 1 13 11.5 8.5 11.5 H2 M7.5 11.5 L12.5 22',
  S: 'M11.5 4 C10 1 3.5 1 2.5 5.5 C2 9 12.5 11.5 12 16.5 C11.5 22 4 22 2 18.5',
  T: 'M1 1 H13 M7 1 V22',
  U: 'M2 1 V15.5 C2 22 12 22 12 15.5 V1',
  V: 'M1.5 1 L7 22 L12.5 1',
  W: 'M1 1 L4 22 L7 9 L10 22 L13 1',
  X: 'M1.5 1 L12.5 22 M12.5 1 L1.5 22',
  Y: 'M1.5 1 L7 11.5 L12.5 1 M7 11.5 V22',
  Z: 'M1.5 1 H12.5 L1.5 22 H12.5',
  '2': 'M2 5.5 C3 1 12 1 12 6 C12 11 4 15 2 22 H12.5',
  '3': 'M2 4.5 C4 1 11.5 1 11.5 6 C11.5 9.5 8 11 5.5 11.2 C8.5 11.5 12 13 12 17 C12 22 4 22 2 18.5',
  '4': 'M10 22 V1 L1.5 15.5 H12.5',
  '5': 'M12 1 H3 L2.5 10.5 C5 9 12 9.5 12 15.5 C12 22 4 22 2 18.5',
  '6': 'M11 3.5 C8.5 1 3 1.5 2 8 C1 16 3 22 7.5 22 C11.5 22 12.5 18 12.5 15 C12.5 11.5 9.5 10 6.5 10.5 C4 11 2.5 13 2 15',
  '7': 'M1.5 1 H12.5 L5 22',
  '8': 'M7 10.8 C3.5 10.5 2.5 7.5 2.5 5.5 C2.5 2 5 1 7 1 C9 1 11.5 2 11.5 5.5 C11.5 7.5 10.5 10.5 7 10.8 Z M7 10.8 C3 11 1.5 14 1.5 16.5 C1.5 20.5 4.5 22 7 22 C9.5 22 12.5 20.5 12.5 16.5 C12.5 14 11 11 7 10.8 Z',
  '9': 'M12 8.5 C11.5 11.5 8.5 12.5 6 12 C2.5 11.5 1.5 7.5 2.5 4.5 C3.5 1.5 7.5 1 9.5 2 C12.5 3.5 12.5 9.5 11.5 15 C10.5 20 6 22 3 20.5'
};

function randomCode(length = 6) {
  let out = '';
  for (let i = 0; i < length; i++) {
    out += ALPHABET[crypto.randomInt(0, ALPHABET.length)];
  }
  return out;
}

function hashAnswer(answer, nonce) {
  return crypto.createHash('sha256').update(`${answer}:${nonce}`).digest('hex');
}

function signPayload(payloadB64, secret) {
  return crypto.createHmac('sha256', secret).update(payloadB64).digest('base64url');
}

function renderVectorSvg(code) {
  const width = 220;
  const height = 64;

  // Background subtle noise curves & dots
  const curves = [];
  for (let i = 0; i < 4; i++) {
    const x1 = crypto.randomInt(4, 30);
    const y1 = crypto.randomInt(8, 56);
    const cx1 = crypto.randomInt(50, 110);
    const cy1 = crypto.randomInt(4, 60);
    const cx2 = crypto.randomInt(115, 175);
    const cy2 = crypto.randomInt(4, 60);
    const x2 = crypto.randomInt(188, 216);
    const y2 = crypto.randomInt(8, 56);
    const opacity = (0.14 + crypto.randomInt(0, 12) / 100).toFixed(2);
    curves.push(
      `<path d="M${x1} ${y1} C${cx1} ${cy1}, ${cx2} ${cy2}, ${x2} ${y2}" fill="none" stroke="#64748B" stroke-opacity="${opacity}" stroke-width="1.35" stroke-linecap="round"/>`
    );
  }

  const dots = [];
  for (let i = 0; i < 18; i++) {
    const cx = crypto.randomInt(6, width - 6);
    const cy = crypto.randomInt(6, height - 6);
    const r = (1 + crypto.randomInt(0, 8) / 10).toFixed(1);
    const opacity = (0.16 + crypto.randomInt(0, 18) / 100).toFixed(2);
    dots.push(`<circle cx="${cx}" cy="${cy}" r="${r}" fill="#475569" fill-opacity="${opacity}"/>`);
  }

  const glyphs = [];
  for (let i = 0; i < code.length; i++) {
    const ch = code[i];
    const d = GLYPH_PATHS[ch];
    const x = 18 + i * 31 + crypto.randomInt(-3, 4);
    const y = 17 + crypto.randomInt(-5, 6);
    const rot = crypto.randomInt(-16, 17);
    const scale = (1.12 + crypto.randomInt(-8, 12) / 100).toFixed(2);
    const skewX = crypto.randomInt(-8, 9);
    const color = COLORS[crypto.randomInt(0, COLORS.length)];
    glyphs.push(
      `<g transform="translate(${x} ${y}) rotate(${rot} 7 11) skewX(${skewX}) scale(${scale})">` +
        `<path d="${d}" fill="none" stroke="${color}" stroke-width="2.55" stroke-linecap="round" stroke-linejoin="round"/>` +
      `</g>`
    );
  }

  return [
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${width} ${height}" width="${width}" height="${height}" role="img" aria-label="Security verification challenge">`,
    `<rect width="${width}" height="${height}" rx="10" fill="#F8FAFC"/>`,
    ...curves,
    ...dots,
    ...glyphs,
    '</svg>'
  ].join('');
}

export function createCaptchaEngine({
  secret,
  ttlMs = 300_000,
  minSubmitMs = 2_500,
  maxUsedEntries = 10_000
}) {
  if (!secret || secret.length < 16) {
    throw new Error('CAPTCHA_SECRET must be set (at least 16 characters).');
  }

  /** @type {Map<string, number>} */
  const usedNonces = new Map();

  function pruneUsed(now) {
    for (const [nonce, exp] of usedNonces) {
      if (exp <= now) {
        usedNonces.delete(nonce);
      }
    }
    while (usedNonces.size > maxUsedEntries) {
      const oldestKey = usedNonces.keys().next().value;
      usedNonces.delete(oldestKey);
    }
  }

  function issueChallenge(now = Date.now()) {
    pruneUsed(now);
    const code = randomCode(6);
    const nonce = crypto.randomBytes(16).toString('hex');
    const payload = {
      n: nonce,
      iat: now,
      exp: now + ttlMs,
      h: hashAnswer(code, nonce)
    };
    const payloadB64 = Buffer.from(JSON.stringify(payload), 'utf8').toString('base64url');
    const sig = signPayload(payloadB64, secret);
    const svg = renderVectorSvg(code);
    const imageDataUri = `data:image/svg+xml;base64,${Buffer.from(svg, 'utf8').toString('base64')}`;

    return {
      token: `${payloadB64}.${sig}`,
      imageDataUri,
      expiresInMs: ttlMs,
      // Returned only when tests inspect challenge internals; omitted by HTTP handler
      _code: code
    };
  }

  function verifyChallenge(token, userAnswer, now = Date.now()) {
    pruneUsed(now);

    if (typeof token !== 'string' || typeof userAnswer !== 'string') {
      return { ok: false, reason: 'invalid_input' };
    }

    const parts = token.split('.');
    if (parts.length !== 2) {
      return { ok: false, reason: 'malformed_token' };
    }

    const [payloadB64, providedSig] = parts;
    const expectedSig = signPayload(payloadB64, secret);

    const providedBuf = Buffer.from(providedSig, 'utf8');
    const expectedBuf = Buffer.from(expectedSig, 'utf8');
    if (providedBuf.length !== expectedBuf.length || !crypto.timingSafeEqual(providedBuf, expectedBuf)) {
      return { ok: false, reason: 'bad_signature' };
    }

    let payload;
    try {
      payload = JSON.parse(Buffer.from(payloadB64, 'base64url').toString('utf8'));
    } catch {
      return { ok: false, reason: 'bad_payload' };
    }

    if (!payload || typeof payload.n !== 'string' || typeof payload.exp !== 'number' || typeof payload.iat !== 'number' || typeof payload.h !== 'string') {
      return { ok: false, reason: 'bad_payload_fields' };
    }

    // Single-use enforcement: reject immediately if nonce was already burned
    if (usedNonces.has(payload.n)) {
      return { ok: false, reason: 'token_already_used' };
    }

    if (now > payload.exp) {
      return { ok: false, reason: 'expired' };
    }

    if (now - payload.iat < minSubmitMs) {
      // Do NOT burn token yet? Actually burn it so bots can't wait & reuse the same token!
      usedNonces.set(payload.n, payload.exp);
      return { ok: false, reason: 'too_fast' };
    }

    // Burn nonce unconditionally on verification attempt (prevents multi-guess brute force on 1 token)
    usedNonces.set(payload.n, payload.exp);

    const normalizedAnswer = userAnswer.trim().toUpperCase().replace(/[^A-Z0-9]/g, '');
    if (normalizedAnswer.length !== 6) {
      return { ok: false, reason: 'wrong_answer' };
    }

    const computedHash = Buffer.from(hashAnswer(normalizedAnswer, payload.n), 'hex');
    const expectedHash = Buffer.from(payload.h, 'hex');
    if (computedHash.length !== expectedHash.length || !crypto.timingSafeEqual(computedHash, expectedHash)) {
      return { ok: false, reason: 'wrong_answer' };
    }

    return { ok: true };
  }

  return {
    issueChallenge,
    verifyChallenge
  };
}
