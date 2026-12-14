import fs from 'node:fs';
import path from 'node:path';

const distDir = path.resolve('dist');
const routes = [
  'index.html',
  'products.html',
  'solutions.html',
  'about.html',
  'contact.html',
  'mulyankan-ai.html',
  'mira.html',
  'technology.html',
  'projects.html',
  'legal/privacy.html',
  'legal/terms.html',
  'legal/cookies.html',
  'legal/compliance.html'
];

let errors = 0;
let navLinksChecked = 0;

for (const file of routes) {
  const filePath = path.join(distDir, file);
  if (!fs.existsSync(filePath)) {
    console.error(`[ERROR] Missing dist file: ${file}`);
    errors++;
    continue;
  }

  const content = fs.readFileSync(filePath, 'utf8');

  if (content.includes('Ideas · Intelligence · Impact') || content.includes('Ideas &middot; Intelligence &middot; Impact')) {
    console.error(`[ERROR] ${file} still contains plural typo "Ideas · Intelligence · Impact"!`);
    errors++;
  }
  if (!content.includes('Idea · Intelligence · Impact') && !content.includes('Idea &middot; Intelligence &middot; Impact')) {
    console.error(`[ERROR] ${file} missing official "Idea · Intelligence · Impact" tagline!`);
    errors++;
  }

  const headerMatch = content.match(/<header[\s\S]*?<\/header>/i);
  if (!headerMatch) {
    console.error(`[ERROR] ${file} missing <header>`);
    errors++;
  } else {
    if (!headerMatch[0].includes('jt-mark-dark.png')) {
      console.error(`[ERROR] ${file} header missing jt-mark-dark.png`);
      errors++;
    }
    if (!headerMatch[0].includes('JAITRAYA TECHNOLABS LLP')) {
      console.error(`[ERROR] ${file} header missing JAITRAYA TECHNOLABS LLP lockup`);
      errors++;
    }
  }

  const navMatch = content.match(/<nav id="header-nav"[\s\S]*?<\/nav>/i);
  if (!navMatch) {
    console.error(`[ERROR] ${file} missing #header-nav`);
    errors++;
  } else {
    const hrefs = [...navMatch[0].matchAll(/href=["']([^"']+)["']/g)].map((m) => m[1]);
    navLinksChecked += hrefs.length;
    const expected = ['/', '/products', '/solutions', '/about', '/contact'];
    for (const exp of expected) {
      if (!hrefs.includes(exp)) {
        console.error(`[ERROR] ${file} #header-nav missing extensionless route "${exp}"`);
        errors++;
      }
    }
    if (hrefs.some((h) => h.includes('.html'))) {
      console.error(`[ERROR] ${file} #header-nav contains .html extension!`);
      errors++;
    }
  }
}

if (errors === 0) {
  console.log(`✅ Navigation audit passed across ${routes.length} routes (${navLinksChecked} nav links, 0 .html links, clean Idea · Intelligence · Impact lockup)!`);
} else {
  console.error(`❌ Found ${errors} nav audit errors.`);
  process.exit(1);
}
