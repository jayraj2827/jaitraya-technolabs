import fs from 'node:fs';
import path from 'node:path';
import assert from 'node:assert/strict';

const rootDir = path.resolve('.');
const distDir = path.join(rootDir, 'dist');
const srcDir = path.join(rootDir, 'src');

const routes = [
  { url: '/', file: 'index.html' },
  { url: '/products', file: 'products.html' },
  { url: '/solutions', file: 'solutions.html' },
  { url: '/about', file: 'about.html' },
  { url: '/contact', file: 'contact.html' },
  { url: '/mulyankan-ai', file: 'mulyankan-ai.html' },
  { url: '/mira', file: 'mira.html' },
  { url: '/technology', file: 'technology.html' },
  { url: '/legal/privacy', file: 'legal/privacy.html' },
  { url: '/legal/terms', file: 'legal/terms.html' },
  { url: '/legal/cookies', file: 'legal/cookies.html' },
  { url: '/legal/compliance', file: 'legal/compliance.html' }
];

let passed = 0;
let failed = 0;

function test(tier, name, fn) {
  try {
    fn();
    passed++;
  } catch (err) {
    failed++;
    console.error(`[FAIL] [${tier}] ${name}: ${err.message}`);
  }
}

function readDist(rel) {
  return fs.readFileSync(path.join(distDir, rel), 'utf8');
}

function readSrc(rel) {
  return fs.readFileSync(path.join(srcDir, rel), 'utf8');
}

// Tier 1: TypeScript React & Vanilla CSS Architecture
test('Tier 1', 'TSX entry and App router exist', () => {
  assert.ok(fs.existsSync(path.join(srcDir, 'main.tsx')));
  assert.ok(fs.existsSync(path.join(srcDir, 'App.tsx')));
  assert.ok(fs.existsSync(path.join(rootDir, 'tsconfig.json')));
});

test('Tier 1', 'Every page folder is colocated with TSX + CSS', () => {
  for (const page of [
    ['Home', 'Home.tsx', 'Home.css'],
    ['Products', 'Products.tsx', 'Products.css'],
    ['Solutions', 'Solutions.tsx', 'Solutions.css'],
    ['About', 'About.tsx', 'About.css'],
    ['Contact', 'Contact.tsx', 'Contact.css'],
    ['MulyankanAI', 'MulyankanAI.tsx', 'MulyankanAI.css'],
    ['Mira', 'Mira.tsx', 'Mira.css'],
    ['Technology', 'Technology.tsx', 'Technology.css'],
    ['Legal', 'LegalPage.tsx', 'LegalPage.css']
  ]) {
    const [folder, tsx, css] = page;
    assert.ok(fs.existsSync(path.join(srcDir, 'pages', folder, tsx)), `Missing ${folder}/${tsx}`);
    assert.ok(fs.existsSync(path.join(srcDir, 'pages', folder, css)), `Missing ${folder}/${css}`);
  }
});

test('Tier 1', 'Zero Tailwind CDN anywhere in dist/ HTML', () => {
  for (const r of routes) {
    const html = readDist(r.file);
    assert.ok(!html.includes('tailwindcss'), `${r.file} includes tailwindcss`);
  }
});

test('Tier 1', 'Global CSS foundation & brand blue token #024794 intact', () => {
  const tokens = readSrc('styles/tokens.css');
  assert.ok(tokens.includes('--jt-cobalt: #024794'));
  assert.ok(tokens.includes('--jt-cobalt-hover: #0356B3'));
  assert.ok(tokens.includes('--jt-obsidian: #000000'));
});

// Tier 2: Extracted Copy Fidelity & Legacy Cleanup
test('Tier 2', 'Singular Idea · Intelligence · Impact tagline across all dist routes', () => {
  for (const r of routes) {
    const html = readDist(r.file);
    assert.ok(!html.includes('Ideas · Intelligence · Impact'), `${r.file} has plural Ideas typo`);
    assert.ok(html.includes('Idea · Intelligence · Impact'), `${r.file} missing Idea tagline`);
  }
});

test('Tier 2', 'Home hero, 6-sector strip & extracted copy verified', () => {
  const home = readDist('index.html');
  assert.ok(home.includes('Technology that turns ideas into'));
  assert.ok(!home.includes('Deterministic enterprise software'));
  for (const sector of ['Education', 'Retail', 'Healthcare', 'Finance', 'Travel', 'Logistics']) {
    assert.ok(home.includes(sector), `Home missing sector ${sector}`);
  }
});

test('Tier 2', 'Products & Solutions use extracted human copy, keep mulyankanai.in & fill business platforms gap', () => {
  const products = readDist('products.html');
  const solutions = readDist('solutions.html');
  const home = readDist('index.html');
  assert.ok(home.includes('Examveriq'));
  assert.ok(products.includes('Examveriq'));
  assert.ok(products.includes('Intelligence in Every Assessment'));
  assert.ok(products.includes('Ready platforms tailored to make'));
  assert.ok(products.includes('https://mulyankanai.in/'));
  assert.ok(!products.includes('mulyankanai.com'));
  assert.ok(products.includes('E-commerce'));
  assert.ok(products.includes('Learning Management'));
  assert.ok(products.includes('Point of'));
  assert.ok(solutions.includes('From the first idea to software built'));
  assert.ok(solutions.includes('Accelerate your work with'));
});

test('Tier 2', 'About page includes brand promise, Our Stack technologies, and Mission & Vision cards', () => {
  const about = readDist('about.html');
  assert.ok(about.includes('Our strength is our people,'));
  assert.ok(about.includes('Our name carries our promise'));
  assert.ok(about.includes('Technologies'));
  assert.ok(about.includes('we work with'));
  assert.ok(about.includes('Our Mission'));
  assert.ok(about.includes('Our Vision'));
  assert.ok(about.includes('cmxcixtechnolabs.com'));
});

test('Tier 2', 'Home stays focused on flagship platforms + centered How We Work slider', () => {
  const home = readDist('index.html');
  assert.ok(!home.includes('Point of Sale'));
  assert.ok(!home.includes('E-commerce Solution'));
  assert.ok(home.includes('work-carousel-shell'));
  assert.ok(home.includes('How We Work Steps'));
  assert.ok(home.includes('heading-accent'));
});

// Tier 3: Pre-Rendering, Extensionless URLs & Production Toggles
test('Tier 3', 'All 12 routes pre-rendered with canonical tags & zero .html internal links', () => {
  for (const r of routes) {
    const html = readDist(r.file);
    assert.ok(html.includes('<header id="site-header"'), `${r.file} not pre-rendered`);
    const expectedCanonical = `https://jaitrayatech.com${r.url}`;
    assert.ok(
      html.includes(`<link rel="canonical" href="${expectedCanonical}">`),
      `${r.file} canonical mismatch (expected ${expectedCanonical})`
    );
    const navHrefs = [...html.matchAll(/href="([^"]+)"/g)]
      .map((m) => m[1])
      .filter((h) => h.startsWith('/') && !h.startsWith('//'));
    for (const h of navHrefs) {
      assert.ok(!h.split('#')[0].split('?')[0].endsWith('.html'), `${r.file} has .html href: ${h}`);
    }
  }
});

test('Tier 3', 'Sitemap & robots use clean extensionless URLs on jaitrayatech.com', () => {
  const sitemap = readDist('sitemap.xml');
  const robots = readDist('robots.txt');
  assert.ok(robots.includes('https://jaitrayatech.com/sitemap.xml'));
  assert.ok(sitemap.includes('https://jaitrayatech.com/products'));
  assert.ok(!sitemap.includes('.html'));
});

test('Tier 3', 'Contact page renders live inquiry form, CAPTCHA challenge & direct contact info', () => {
  const contact = readDist('contact.html');
  assert.ok(contact.includes('index, follow'));
  assert.ok(contact.includes('id="contact-form"'));
  assert.ok(contact.includes('contact@jaitrayatech.com'));
  assert.ok(contact.includes('+91 97734 54479'));
  assert.ok(contact.includes('Security Verification'));
  assert.ok(!contact.includes('Direct Inquiry Desk'));
});

test('Tier 3', 'Footer keeps legal links hidden behind showLegalLinks flag', () => {
  const home = readDist('index.html');
  const footerMatch = home.match(/<footer[\s\S]*?<\/footer>/);
  assert.ok(footerMatch);
  assert.ok(!footerMatch[0].includes('/legal/privacy'));
});

// Tier 4: Interactive & Accessibility Parity
test('Tier 4', 'Home slider, Mulyankan playground & MIRA simulator markup rendered cleanly', () => {
  const home = readDist('index.html');
  const mulyankan = readDist('mulyankan-ai.html');
  const mira = readDist('mira.html');

  assert.ok(home.includes('id="slideshow-track"'));
  assert.ok(home.includes('role="tablist"'));
  assert.ok(mulyankan.includes('Mulyankan AI Evaluation Sandbox'));
  assert.ok(mulyankan.includes('Semantic Matching Tolerance'));
  assert.ok(mira.includes('Interactive Tri-Modal Search Console'));
  assert.ok(mira.includes('Perovskite Thermal Stress'));
});

console.log(`--- E2E SUMMARY: ${passed} passed, ${failed} failed ---`);
if (failed > 0) process.exit(1);
console.log('✅ ALL 4-TIER E2E CHECKS PASSED CLEANLY!');
