import { describe, expect, it } from 'vitest';
import { canonicalUrl, headFor, normalizePath, renderHeadTags } from './seo';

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
});
