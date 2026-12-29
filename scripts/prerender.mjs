// Runs after `vite build` and `vite build --ssr`. For every page it renders the
// React app to HTML, adds that page's <head> tags, and writes
// dist/<page>/index.html. Search engines and link previews then see real
// content, and GitHub Pages can serve every page address directly.
// It also rewrites the portfolio entries in dist/sitemap.xml.
import { execSync } from 'node:child_process';
import { mkdir, readFile, rm, writeFile } from 'node:fs/promises';
import { join, resolve } from 'node:path';
import { pathToFileURL } from 'node:url';

const dist = resolve('dist');
const ssrDir = resolve('dist-ssr');

const { render, PRERENDER_PATHS, renderHeadTags, canonicalUrl } = await import(
  pathToFileURL(join(ssrDir, 'entry-server.js')).href
);

const template = await readFile(join(dist, 'index.html'), 'utf8');
const ROOT = '<div id="root"></div>';
const HEAD_MARKER = '<!--app-head-->';
if (!template.includes(ROOT) || !template.includes(HEAD_MARKER)) {
  throw new Error(`index.html must contain ${ROOT} and ${HEAD_MARKER}`);
}
// Each page gets its own title and description, so drop the template's defaults.
const base = template
  .replace(/\s*<title>[\s\S]*?<\/title>/, '')
  .replace(/\s*<meta name="description"[^>]*>/, '');

for (const path of PRERENDER_PATHS) {
  const appHtml = await render(path);
  const html = base.replace(HEAD_MARKER, renderHeadTags(path)).replace(ROOT, `<div id="root">${appHtml}</div>`);
  const dir = path === '/' ? dist : join(dist, path);
  await mkdir(dir, { recursive: true });
  await writeFile(join(dir, 'index.html'), html);
  console.log(`prerendered ${path}`);
}

// Sitemap: keep every other entry (Sundarkand, Shramlekha, LekhaSheet), replace ours.
const lastmod = (() => {
  try {
    return execSync('git log -1 --format=%cs', { encoding: 'utf8' }).trim();
  } catch {
    return new Date().toISOString().slice(0, 10);
  }
})();
const sitemapPath = join(dist, 'sitemap.xml');
const sitemap = await readFile(sitemapPath, 'utf8');
const ours = new Set(PRERENDER_PATHS.map(path => canonicalUrl(path)));
const kept = sitemap.replace(/[ \t]*<url><loc>([^<]+)<\/loc>[\s\S]*?<\/url>\n?/g, (entry, loc) =>
  ours.has(loc) ? '' : entry,
);
const entries = [...ours].map(loc => `  <url><loc>${loc}</loc><lastmod>${lastmod}</lastmod></url>\n`).join('');
const updated = kept.replace(/(<urlset[^>]*>\n)/, `$1${entries}`);
if (updated === kept) throw new Error('Could not find <urlset> in sitemap.xml');
await writeFile(sitemapPath, updated);
console.log(`sitemap: ${ours.size} portfolio pages, lastmod ${lastmod}`);

await rm(ssrDir, { recursive: true, force: true });
