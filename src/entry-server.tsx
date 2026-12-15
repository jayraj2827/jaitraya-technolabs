import { renderToString } from 'react-dom/server';
import { StaticRouter } from 'react-router-dom';
import { AppRoutes } from './App';
import { HOME_DATA } from './pages/Home/homeData';
import { PRODUCTS_DATA } from './pages/Products/productsData';
import { SOLUTIONS_DATA } from './pages/Solutions/solutionsData';
import { ABOUT_DATA } from './pages/About/aboutData';
import { MULYANKAN_DATA } from './pages/MulyankanAI/mulyankanData';
import { MIRA_DATA } from './pages/Mira/miraData';
import { TECHNOLOGY_DATA } from './pages/Technology/technologyData';
import { PROJECTS_DATA } from './pages/Projects/projectsData';
import { LEGAL_DOCUMENTS } from './pages/Legal/legalData';
import { SITE } from './data/site';

export interface RouteMetaEntry {
  url: string;
  outFile: string;
  title: string;
  description: string;
  noindex?: boolean;
}

export const PRERENDER_ROUTES: RouteMetaEntry[] = [
  { url: '/', outFile: 'index.html', ...HOME_DATA.meta },
  { url: '/products', outFile: 'products.html', ...PRODUCTS_DATA.meta },
  { url: '/solutions', outFile: 'solutions.html', ...SOLUTIONS_DATA.meta },
  { url: '/about', outFile: 'about.html', ...ABOUT_DATA.meta },
  {
    url: '/contact',
    outFile: 'contact.html',
    title: SITE.features.contactComingSoon
      ? 'Contact Us — Coming Soon | Jaitraya TechnoLabs LLP'
      : 'Contact Us — Jaitraya TechnoLabs LLP',
    description:
      'Connect with Jaitraya TechnoLabs LLP for custom software, Mulyankan AI pilots, MIRA Workstation deployments, or engineering collaboration.',
    noindex: SITE.features.contactComingSoon
  },
  { url: '/mulyankan-ai', outFile: 'mulyankan-ai.html', ...MULYANKAN_DATA.meta },
  { url: '/mira', outFile: 'mira.html', ...MIRA_DATA.meta },
  { url: '/technology', outFile: 'technology.html', ...TECHNOLOGY_DATA.meta },
  { url: '/projects', outFile: 'projects.html', ...PROJECTS_DATA.meta },
  {
    url: '/legal/privacy',
    outFile: 'legal/privacy.html',
    title: LEGAL_DOCUMENTS.privacy.metaTitle,
    description: LEGAL_DOCUMENTS.privacy.metaDescription,
    noindex: true
  },
  {
    url: '/legal/terms',
    outFile: 'legal/terms.html',
    title: LEGAL_DOCUMENTS.terms.metaTitle,
    description: LEGAL_DOCUMENTS.terms.metaDescription,
    noindex: true
  },
  {
    url: '/legal/cookies',
    outFile: 'legal/cookies.html',
    title: LEGAL_DOCUMENTS.cookies.metaTitle,
    description: LEGAL_DOCUMENTS.cookies.metaDescription,
    noindex: true
  },
  {
    url: '/legal/compliance',
    outFile: 'legal/compliance.html',
    title: LEGAL_DOCUMENTS.compliance.metaTitle,
    description: LEGAL_DOCUMENTS.compliance.metaDescription,
    noindex: true
  }
];

export function renderRouteHtml(url: string): string {
  return renderToString(
    <StaticRouter location={url}>
      <AppRoutes />
    </StaticRouter>
  );
}
