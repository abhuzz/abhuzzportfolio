import { PAGES, SITE_TITLE } from './pages';
import { findProject, projects, stacksOf } from '../content/projects';
import type { Project } from '../content/projects';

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
  jsonLd?: object[];
}

/** Every address that gets its own pre-rendered page: the menu pages, then each project. */
export const PRERENDER_PATHS: string[] = [...PAGES.map(p => p.path), ...projects.map(p => `/projects/${p.slug}`)];

// Search results show about 155 characters; cut at a word.
const shorten = (text: string, max = 158) => {
  if (text.length <= max) return text;
  return `${text.slice(0, text.lastIndexOf(' ', max - 1))}…`;
};

const appStoreUrl = (project: Project) =>
  project.appStore ?? (project.link?.includes('apps.apple.com') ? project.link : undefined);

const projectJsonLd = (project: Project, url: string): object[] => {
  const breadcrumb = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: canonicalUrl('/') },
      { '@type': 'ListItem', position: 2, name: 'Projects', item: canonicalUrl('/projects') },
      { '@type': 'ListItem', position: 3, name: project.title, item: url },
    ],
  };
  const store = appStoreUrl(project);
  if (!store) return [breadcrumb];
  const systems = stacksOf(project).flatMap(stack =>
    stack === 'Swift / iOS' ? ['iOS'] : stack === 'Kotlin / Android' ? ['Android'] : stack === 'Watch apps' ? ['watchOS'] : ['iOS', 'Android'],
  );
  return [
    breadcrumb,
    {
      '@context': 'https://schema.org',
      '@type': 'MobileApplication',
      name: project.title,
      description: project.description,
      url,
      downloadUrl: store,
      operatingSystem: [...new Set(systems)].join(', ') || 'iOS',
      applicationCategory: 'MobileApplication',
      author: { '@type': 'Person', name: 'Abhay Korat', url: `${SITE_URL}/` },
    },
  ];
};

export const headFor = (pathname: string): Head => {
  const path = normalizePath(pathname);
  const page = PAGES.find(p => p.path === path);
  if (page) {
    const canonical = canonicalUrl(page.path);
    return { title: page.title, description: page.description, canonical, jsonLd: page.path === '/' ? [PERSON_JSON_LD] : undefined };
  }
  const project = path.startsWith('/projects/') ? findProject(path.slice('/projects/'.length)) : undefined;
  if (project) {
    const canonical = canonicalUrl(path);
    return {
      title: `${project.title} | Abhay Korat`,
      description: shorten(project.description),
      canonical,
      jsonLd: projectJsonLd(project, canonical),
    };
  }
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
  for (const data of head.jsonLd ?? []) {
    // "<" is escaped so the JSON can never close the <script> tag early.
    const json = JSON.stringify(data).replace(/</g, '\\u003c');
    tags.push(`<script type="application/ld+json">${json}</script>`);
  }
  return tags.join('\n    ');
};
