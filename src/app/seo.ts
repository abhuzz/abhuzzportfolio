import { PAGES, SITE_TITLE } from './pages';

export const SITE_URL = 'https://abhaykorat.com';
const SHARE_IMAGE = `${SITE_URL}/spaceprofile.png`;

// "/about/" and "/about" are the same page.
export const normalizePath = (pathname: string) =>
  pathname.length > 1 ? pathname.replace(/\/+$/, '') : '/';

// GitHub Pages serves each page from a folder, so its real address ends in "/".
export const canonicalUrl = (path: string) => (path === '/' ? `${SITE_URL}/` : `${SITE_URL}${path}/`);

export interface Head {
  title: string;
  description: string;
  canonical?: string;
  noindex?: boolean;
}

export const headFor = (pathname: string): Head => {
  const path = normalizePath(pathname);
  const page = PAGES.find(p => p.path === path);
  if (page) return { title: page.title, description: page.description, canonical: canonicalUrl(page.path) };
  return { title: `Page not found | ${SITE_TITLE}`, description: PAGES[0].description, noindex: true };
};

export const PERSON_JSON_LD = {
  '@context': 'https://schema.org',
  '@type': 'Person',
  name: 'Abhay Korat',
  jobTitle: 'Lead Software Engineer and Mobile App Architect',
  url: `${SITE_URL}/`,
  image: SHARE_IMAGE,
  address: { '@type': 'PostalAddress', addressLocality: 'Surat', addressRegion: 'Gujarat', addressCountry: 'IN' },
  sameAs: ['https://linkedin.com/in/abhaykorat', 'https://github.com/abhuzz'],
  knowsAbout: ['iOS', 'Swift', 'SwiftUI', 'Flutter', 'Dart', 'Android', 'Kotlin', 'Jetpack Compose', 'Mobile architecture', 'CI/CD'],
};

const escapeHtml = (text: string) =>
  text.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

// The <head> tags written into each pre-rendered page.
export const renderHeadTags = (pathname: string): string => {
  const head = headFor(pathname);
  const isHome = normalizePath(pathname) === '/';
  const tags = [
    `<title>${escapeHtml(head.title)}</title>`,
    `<meta name="description" content="${escapeHtml(head.description)}" />`,
  ];
  if (head.noindex) tags.push('<meta name="robots" content="noindex" />');
  if (head.canonical) {
    tags.push(
      `<link rel="canonical" href="${head.canonical}" />`,
      `<meta property="og:type" content="${isHome ? 'profile' : 'website'}" />`,
      `<meta property="og:site_name" content="Abhay Korat" />`,
      `<meta property="og:title" content="${escapeHtml(head.title)}" />`,
      `<meta property="og:description" content="${escapeHtml(head.description)}" />`,
      `<meta property="og:url" content="${head.canonical}" />`,
      `<meta property="og:image" content="${SHARE_IMAGE}" />`,
      `<meta property="og:image:width" content="1024" />`,
      `<meta property="og:image:height" content="1024" />`,
      `<meta property="og:image:alt" content="Abhay Korat as an astronaut holding a phone" />`,
      `<meta name="twitter:card" content="summary" />`,
      `<meta name="twitter:title" content="${escapeHtml(head.title)}" />`,
      `<meta name="twitter:description" content="${escapeHtml(head.description)}" />`,
      `<meta name="twitter:image" content="${SHARE_IMAGE}" />`,
    );
  }
  if (isHome) {
    // "<" is escaped so the JSON can never close the <script> tag early.
    const json = JSON.stringify(PERSON_JSON_LD).replace(/</g, '\\u003c');
    tags.push(`<script type="application/ld+json">${json}</script>`);
  }
  return tags.join('\n    ');
};
