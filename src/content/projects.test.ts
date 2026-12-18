import { describe, expect, it } from 'vitest';
import { ALL_DOMAINS, findProject, projects, relatedProjects, stacksOf } from './projects';
import { toSlug } from '../hooks/useFilterParam';

describe('projects', () => {
  it('has a unique, URL-safe slug for every project', () => {
    const slugs = projects.map(p => p.slug);
    expect(new Set(slugs).size).toBe(slugs.length);
    for (const slug of slugs) expect(slug).toMatch(/^[a-z0-9]+(-[a-z0-9]+)*$/);
  });

  it('gives every project at least one known domain', () => {
    for (const p of projects) {
      expect(p.domains.length).toBeGreaterThan(0);
      for (const d of p.domains) expect(ALL_DOMAINS).toContain(d);
    }
  });

  it('works out the stack from the tags', () => {
    expect(stacksOf(findProject('sundarkand')!)).toEqual(['Swift / iOS', 'Kotlin / Android', 'Flutter', 'Watch apps']);
    expect(stacksOf(findProject('surginav-xr')!)).toEqual(['Kotlin / Android']);
  });

  it('finds projects by slug and nothing for an unknown one', () => {
    expect(findProject('lekhasheet')?.title).toBe('LekhaSheet');
    expect(findProject('no-such-app')).toBeUndefined();
    expect(findProject(undefined)).toBeUndefined();
  });

  it('suggests related projects, never the project itself', () => {
    const sundarkand = findProject('sundarkand')!;
    const related = relatedProjects(sundarkand);
    expect(related.length).toBeGreaterThan(0);
    expect(related.length).toBeLessThanOrEqual(3);
    expect(related.map(p => p.slug)).not.toContain('sundarkand');
  });

  it('makes filter values URL-friendly', () => {
    expect(toSlug('Swift / iOS')).toBe('swift-ios');
    expect(toSlug('XR & Computer Vision')).toBe('xr-computer-vision');
  });
});
