import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import { build } from 'vite';

const rootDir = path.resolve('.');
const distDir = path.join(rootDir, 'dist');
const ssrOutDir = path.join(rootDir, '.vite-ssr');
const templatePath = path.join(distDir, 'index.html');

function escapeHtmlAttr(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/"/g, '&quot;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

function injectRouteMeta(html, route) {
  const canonicalPath = route.url === '/' ? '/' : route.url;
  const canonicalUrl = `https://jaitrayatech.com${canonicalPath}`;
  const robots = route.noindex
    ? 'noindex, nofollow'
    : 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1';

  return html
    .replace(/<title>[\s\S]*?<\/title>/, `<title>${escapeHtmlAttr(route.title)}</title>`)
    .replace(
      /<meta name="description" content="[^"]*">/,
      `<meta name="description" content="${escapeHtmlAttr(route.description)}">`
    )
    .replace(
      /<meta name="robots" content="[^"]*">/,
      `<meta name="robots" content="${robots}">`
    )
    .replace(
      /<link rel="canonical" href="[^"]*">/,
      `<link rel="canonical" href="${canonicalUrl}">`
    )
    .replace(
      /<meta property="og:title" content="[^"]*">/,
      `<meta property="og:title" content="${escapeHtmlAttr(route.title)}">`
    )
    .replace(
      /<meta property="og:description" content="[^"]*">/,
      `<meta property="og:description" content="${escapeHtmlAttr(route.description)}">`
    )
    .replace(
      /<meta property="og:url" content="[^"]*">/,
      `<meta property="og:url" content="${canonicalUrl}">`
    )
    .replace(
      /<meta name="twitter:title" content="[^"]*">/,
      `<meta name="twitter:title" content="${escapeHtmlAttr(route.title)}">`
    )
    .replace(
      /<meta name="twitter:description" content="[^"]*">/,
      `<meta name="twitter:description" content="${escapeHtmlAttr(route.description)}">`
    )
    .replace(
      /<meta name="twitter:url" content="[^"]*">/,
      `<meta name="twitter:url" content="${canonicalUrl}">`
    );
}

async function run() {
  if (!fs.existsSync(templatePath)) {
    throw new Error('dist/index.html missing — run `vite build` first.');
  }

  const template = fs.readFileSync(templatePath, 'utf8');

  await build({
    root: rootDir,
    logLevel: 'silent',
    build: {
      ssr: 'src/entry-server.tsx',
      outDir: '.vite-ssr',
      emptyOutDir: true
    }
  });

  try {
    const ssrEntryUrl = pathToFileURL(path.join(ssrOutDir, 'entry-server.js')).href;
    const { PRERENDER_ROUTES, renderRouteHtml } = await import(ssrEntryUrl);

    for (const route of PRERENDER_ROUTES) {
      const appHtml = renderRouteHtml(route.url);
      let pageHtml = template.replace('<!--app-html-->', appHtml);
      pageHtml = injectRouteMeta(pageHtml, route);

      const outPath = path.join(distDir, route.outFile);
      fs.mkdirSync(path.dirname(outPath), { recursive: true });
      fs.writeFileSync(outPath, pageHtml, 'utf8');
    }

    console.log(`✅ Pre-rendered ${PRERENDER_ROUTES.length} static SEO routes into dist/.`);
  } finally {
    fs.rmSync(ssrOutDir, { recursive: true, force: true });
  }
}

run().catch((err) => {
  console.error('❌ Prerender failed:', err);
  process.exit(1);
});
