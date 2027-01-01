import { useEffect } from 'react';
import { SITE } from '../data/site';

export interface PageMetaInput {
  title: string;
  description?: string;
  canonicalPath?: string;
  noindex?: boolean;
  ogImage?: string;
}

const INDEX_ROBOTS = 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1';

function upsertMeta(selector: string, attrs: Record<string, string>, content: string) {
  let el = document.head.querySelector(selector);
  if (!el) {
    el = document.createElement('meta');
    Object.entries(attrs).forEach(([k, v]) => el!.setAttribute(k, v));
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
}

function upsertLink(rel: string, href: string) {
  let el = document.head.querySelector(`link[rel="${rel}"]`);
  if (!el) {
    el = document.createElement('link');
    el.setAttribute('rel', rel);
    document.head.appendChild(el);
  }
  el.setAttribute('href', href);
}

export function usePageMeta({
  title,
  description,
  canonicalPath = '/',
  noindex = false,
  ogImage
}: PageMetaInput) {
  useEffect(() => {
    const cleanPath = canonicalPath === '/' ? '/' : canonicalPath.replace(/\/+$/, '');
    const canonicalUrl = `${SITE.domain}${cleanPath}`;
    const fullTitle = title || `${SITE.shortName} — ${SITE.tagline}`;
    const fullDesc = description || SITE.footerSummary;
    const imageUrl = ogImage || SITE.logos.ogImage;

    document.title = fullTitle;
    upsertMeta('meta[name="description"]', { name: 'description' }, fullDesc);
    upsertMeta(
      'meta[name="robots"]',
      { name: 'robots' },
      noindex ? 'noindex, nofollow' : INDEX_ROBOTS
    );
    upsertMeta('meta[property="og:title"]', { property: 'og:title' }, fullTitle);
    upsertMeta('meta[property="og:description"]', { property: 'og:description' }, fullDesc);
    upsertMeta('meta[property="og:url"]', { property: 'og:url' }, canonicalUrl);
    upsertMeta('meta[property="og:image"]', { property: 'og:image' }, imageUrl);
    upsertMeta('meta[name="twitter:title"]', { name: 'twitter:title' }, fullTitle);
    upsertMeta('meta[name="twitter:description"]', { name: 'twitter:description' }, fullDesc);
    upsertMeta('meta[name="twitter:url"]', { name: 'twitter:url' }, canonicalUrl);
    upsertMeta('meta[name="twitter:image"]', { name: 'twitter:image' }, imageUrl);
    upsertLink('canonical', canonicalUrl);
  }, [title, description, canonicalPath, noindex, ogImage]);
}
