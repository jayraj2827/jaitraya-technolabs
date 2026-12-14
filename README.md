# Jaitraya TechnoLabs Official Website

Official corporate website for **Jaitraya TechnoLabs LLP** (`https://jaitrayatech.com/`). Built with **TypeScript React (`.tsx`)**, **Vite**, **React Router**, and **Pure Vanilla CSS** (zero CSS frameworks), pre-rendered into static SEO HTML in `dist/` with extensionless production URLs (`/`, `/products`, `/solutions`, `/about`, `/contact`, `/mulyankan-ai`, `/mira`).

---

## Developer Folder Structure

```text
├── package.json              # dev, typecheck, build, verify, audit:nav, test:e2e, check
├── tsconfig.json             # Strict TypeScript settings
├── vite.config.js            # Vite + React build configuration -> dist/
├── index.html                # Vite HTML template shell
├── public/                   # Static favicons, robots.txt, sitemap.xml & assets/images/
└── src/
    ├── main.tsx              # App entry (imports src/styles/global.css)
    ├── App.tsx               # Clean extensionless route table
    ├── entry-server.tsx      # SSR helper used during post-build pre-rendering
    ├── data/
    │   └── site.ts           # Single source of truth: brand tagline, links & feature toggles
    ├── styles/
    │   ├── global.css        # Global Vanilla CSS aggregator
    │   ├── tokens.css        # Brand tokens (#000000, #203864, #2C4A82, #F8FAFC, typography)
    │   ├── base.css          # Reset, grids, section containers, typography helpers
    │   └── motion.css        # 112deg glide capsules, bidirectional scroll reveals, hero stage
    ├── hooks/                # Custom TS hooks (useAdaptiveHeader, useScrollReveal, useHeroScrub, ...)
    ├── components/           # Shared isolated UI folders (Navbar/, Footer/, HeroStage/, CapsuleButton/, Layout/)
    └── pages/                # Colocated page folders (TSX + Vanilla CSS + Typed Data in 1 folder)
        ├── Home/
        ├── Products/
        ├── Solutions/
        ├── About/
        ├── Contact/
        ├── MulyankanAI/
        ├── Mira/
        ├── Technology/
        ├── Projects/
        └── Legal/
```

---

## Local Development & Verification

```bash
npm install          # Install dependencies
npm run dev          # Start Vite dev server at http://localhost:3000
npm run typecheck    # Strict TypeScript check
npm run build        # Typecheck + bundle JS/CSS + pre-render all 13 SEO HTML routes into dist/
npm run check        # Full build + link/asset verify + nav audit + 4-tier E2E checks
```

### Feature Toggles (`src/data/site.ts`)
- `SITE.features.contactComingSoon`: Currently `true` (`Coming Soon` UI with `noindex`). Flip to `false` once domain email setup is ready to expose the full inquiry form & Direct Engineering Desk.
- `SITE.features.showLegalLinks`: Currently `false`. Flip to `true` to display footer links for Privacy, Terms, Cookies & Compliance.

---

## Production Nginx Routing (`/etc/nginx/sites-available/jaitrayatech.com`)

Serve `dist/` with extensionless resolution and `301` canonical cleanup for legacy `.html` URLs:

```nginx
if ($request_uri ~ ^/index(\.html)?$) {
    return 301 /;
}
if ($request_uri ~ ^/(.+)\.html$) {
    return 301 /$1;
}

location / {
    try_files $uri $uri.html $uri/ /index.html;
}
```
