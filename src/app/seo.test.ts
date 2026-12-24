import { describe, expect, it } from 'vitest';
import { canonicalUrl, headFor, normalizePath, PRERENDER_PATHS, renderHeadTags } from './seo';
import { projects } from '../content/projects';

describe('seo', () => {
  it('treats a trailing slash as the same page', () => {
    expect(normalizePath('/about/')).toBe('/about');
    expect(normalizePath('/')).toBe('/');
  });

  it('builds canonical addresses the way GitHub Pages serves them', () => {
    expect(canonicalUrl('/')).toBe('https://abhaykorat.com/');
    expect(canonicalUrl('/projects')).toBe('https://abhaykorat.com/projects/');
  });

  it('gives each page its own title and description', () => {
    const about = headFor('/about/');
    expect(about.title).toBe('About | Abhay Korat');
    expect(about.description.length).toBeGreaterThan(50);
    expect(about.canonical).toBe('https://abhaykorat.com/about/');
  });

  it('marks unknown pages noindex', () => {
    expect(headFor('/nope')).toMatchObject({ noindex: true });
    expect(renderHeadTags('/nope')).toContain('<meta name="robots" content="noindex" />');
  });

  it('adds Person structured data only on the home page', () => {
    expect(renderHeadTags('/')).toContain('"@type":"Person"');
    expect(renderHeadTags('/about')).not.toContain('application/ld+json');
  });

  it('writes one title and Open Graph tags', () => {
    const tags = renderHeadTags('/projects');
    expect(tags.match(/<title>/g)).toHaveLength(1);
    expect(tags).toContain('<meta property="og:url" content="https://abhaykorat.com/projects/" />');
  });

  it('pre-renders every menu page and every project', () => {
    expect(PRERENDER_PATHS).toContain('/about');
    expect(PRERENDER_PATHS).toHaveLength(6 + projects.length);
    for (const p of projects) expect(PRERENDER_PATHS).toContain(`/projects/${p.slug}`);
  });

  it('gives a project page its own title, a short description and a breadcrumb', () => {
    const head = headFor('/projects/surginav-xr/');
    expect(head.title).toBe('SurgiNav XR | Abhay Korat');
    expect(head.canonical).toBe('https://abhaykorat.com/projects/surginav-xr/');
    expect(head.description.length).toBeLessThanOrEqual(160);
    const tags = renderHeadTags('/projects/surginav-xr');
    expect(tags).toContain('"@type":"BreadcrumbList"');
    expect(tags).not.toContain('MobileApplication');
  });

  it('describes App Store apps as mobile applications', () => {
    const tags = renderHeadTags('/projects/sundarkand');
    expect(tags).toContain('"@type":"MobileApplication"');
    expect(tags).toContain('"downloadUrl":"https://apps.apple.com/us/app/sundarkand-path/id6836735500"');
  });

  it('treats an unknown project as page not found', () => {
    expect(headFor('/projects/no-such-app')).toMatchObject({ noindex: true });
  });

  it('gives the XTS page a breadcrumb but no app-store data', () => {
    const tags = renderHeadTags('/projects/xtsapp');
    expect(headFor('/projects/xtsapp').title).toBe('XTSApp | Abhay Korat');
    expect(tags).toContain('"@type":"BreadcrumbList"');
    expect(tags).not.toContain('MobileApplication');
  });

  it('describes BullForce as a mobile application with its App Store link', () => {
    const tags = renderHeadTags('/projects/bullforce');
    expect(headFor('/projects/bullforce').title).toBe('BullForce | Abhay Korat');
    expect(tags).toContain('"@type":"MobileApplication"');
    expect(tags).toContain('"downloadUrl":"https://apps.apple.com/in/app/bullforce/id6473841422"');
  });

  it('describes Alley Data as a mobile application with its App Store link', () => {
    const tags = renderHeadTags('/projects/alleydata');
    expect(headFor('/projects/alleydata').title).toBe('AlleyData | Abhay Korat');
    expect(tags).toContain('"downloadUrl":"https://apps.apple.com/us/app/alley-data/id1367464100"');
  });
});

