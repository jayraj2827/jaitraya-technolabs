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

let totalErrors = 0;
let totalChecks = 0;
let totalAnchorsChecked = 0;

console.log('--- STARTING DIST CLEAN-URL VERIFICATION AUDIT ---');

const cache = new Map();
function readCached(absPath) {
  if (!cache.has(absPath)) {
    cache.set(absPath, fs.existsSync(absPath) ? fs.readFileSync(absPath, 'utf8') : null);
  }
  return cache.get(absPath);
}

function escapeRegex(str) {
  return str.replace(/[-/\\^$*+?.()|[\]{}]/g, '\\$&');
}

function resolveDistPath(urlPath, currentFileAbs) {
  if (!urlPath) return currentFileAbs;
  const clean = urlPath.replace(/^\/+/, '');
  if (!clean) return path.join(distDir, 'index.html');

  const direct = path.join(distDir, clean);
  if (fs.existsSync(direct) && fs.statSync(direct).isFile()) return direct;

  const htmlFallback = path.join(distDir, `${clean}.html`);
  if (fs.existsSync(htmlFallback)) return htmlFallback;

  const indexFallback = path.join(distDir, clean, 'index.html');
  if (fs.existsSync(indexFallback)) return indexFallback;

  return null;
}

for (const file of routes) {
  const filePath = path.join(distDir, file);
  if (!fs.existsSync(filePath)) {
    console.error(`[ERROR] Built route missing in dist/: ${file}`);
    totalErrors++;
    continue;
  }

  const content = readCached(filePath);
  if (content.includes('cdn.tailwindcss.com')) {
    console.error(`[ERROR] ${file} still references cdn.tailwindcss.com!`);
    totalErrors++;
  }

  const hrefMatches = content.matchAll(/href=["']([^"']+)["']/g);
  for (const match of hrefMatches) {
    totalChecks++;
    const rawHref = match[1].trim();

    if (
      rawHref.startsWith('mailto:') ||
      rawHref.startsWith('tel:') ||
      rawHref.startsWith('javascript:') ||
      rawHref.startsWith('http://') ||
      rawHref.startsWith('https://')
    ) {
      continue;
    }

    const [pathWithQuery, hash] = rawHref.split('#');
    const pathOnly = (pathWithQuery || '').split('?')[0].trim();

    if (pathOnly.endsWith('.html')) {
      console.error(`[NON-CLEAN ROUTE] in ${file}: href="${rawHref}" must be extensionless!`);
      totalErrors++;
    }

    const resolvedTarget = resolveDistPath(pathOnly, filePath);
    if (!resolvedTarget) {
      console.error(`[BROKEN LINK] in ${file}: href="${rawHref}" does not resolve inside dist/`);
      totalErrors++;
      continue;
    }

    if (hash && hash.trim().length > 0) {
      totalAnchorsChecked++;
      const targetContent = readCached(resolvedTarget);
      const anchorRegex = new RegExp(`(?:id|name)=["']${escapeRegex(hash.trim())}["']`, 'i');
      if (!targetContent || !anchorRegex.test(targetContent)) {
        console.error(`[BROKEN ANCHOR] in ${file}: href="${rawHref}" -> #${hash} not found in ${path.relative(distDir, resolvedTarget)}`);
        totalErrors++;
      }
    }
  }

  const srcMatches = content.matchAll(/src=["']([^"']+)["']/g);
  for (const match of srcMatches) {
    totalChecks++;
    const rawSrc = match[1].trim();
    if (rawSrc.startsWith('data:') || rawSrc.startsWith('http://') || rawSrc.startsWith('https://')) {
      continue;
    }
    const cleanSrc = rawSrc.split('?')[0].split('#')[0].replace(/^\/+/, '');
    const assetPath = path.join(distDir, cleanSrc);
    if (!fs.existsSync(assetPath)) {
      console.error(`[BROKEN SRC] in ${file}: src="${rawSrc}" not found at ${assetPath}`);
      totalErrors++;
    }
  }
}

console.log(`--- AUDIT FINISHED: Checked ${totalChecks} assets & clean links (${totalAnchorsChecked} anchors) across ${routes.length} routes. Errors: ${totalErrors} ---`);
if (totalErrors > 0) {
  process.exit(1);
}
console.log('✅ ALL BUILT CLEAN ROUTES, ASSETS, STYLES, AND ANCHORS VERIFIED SUCCESSFULLY!');
