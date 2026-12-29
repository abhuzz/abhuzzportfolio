/// <reference types="node" />
import { existsSync } from 'node:fs';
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

  it('points every screenshot at a file that exists, with real dimensions', () => {
    for (const p of projects) {
      for (const shot of p.screenshots ?? []) {
        expect(existsSync(`public${shot.src}`), `${p.slug}: ${shot.src}`).toBe(true);
        if (shot.thumb) expect(existsSync(`public${shot.thumb}`), `${p.slug}: ${shot.thumb}`).toBe(true);
        expect(shot.width).toBeGreaterThan(0);
        expect(shot.height).toBeGreaterThan(0);
        expect(shot.alt.length).toBeGreaterThan(10);
      }
    }
  });

  it('features Shramlekha, XTS, BullForce, SurgiNav XR and Alley Data', () => {
    const featured = projects.filter(p => p.featured);
    expect(featured.map(p => p.slug)).toEqual(['shramlekha', 'xtsapp', 'bullforce', 'surginav-xr', 'alleydata']);
  });

  it('gives XTS its screenshots, highlights and architecture', () => {
    const xts = findProject('xtsapp')!;
    expect(xts.screenshots).toHaveLength(4);
    expect(xts.highlights!.length).toBeGreaterThanOrEqual(7);
    expect(new Set(xts.highlights!.map(h => h.title)).size).toBe(xts.highlights!.length);
    const layers = xts.architecture!.layers;
    expect(layers.length).toBeGreaterThanOrEqual(5);
    for (const layer of layers) expect(layer.items.length).toBeGreaterThan(0);
    expect(new Set(layers.map(l => l.label)).size).toBe(layers.length);
  });

  it('gives BullForce its screenshots, highlights, onboarding journey and architecture', () => {
    const bull = findProject('bullforce')!;
    expect(bull.screenshots).toHaveLength(9);
    expect(bull.highlights!.length).toBeGreaterThanOrEqual(8);
    expect(new Set(bull.highlights!.map(h => h.title)).size).toBe(bull.highlights!.length);
    expect(bull.flow!.steps).toHaveLength(9);
    expect(bull.flow!.steps[bull.flow!.steps.length - 1]).toMatch(/demat/i);
    expect(bull.architecture!.layers.length).toBeGreaterThanOrEqual(5);
  });

  it('links BullForce to both stores', () => {
    const bull = findProject('bullforce')!;
    expect(bull.appStore).toBe('https://apps.apple.com/in/app/bullforce/id6473841422');
    expect(bull.playStore).toContain('play.google.com/store/apps/details?id=com.bullforce.xts');
  });

  it('gives Alley Data its screenshots, highlights, feature map and store links', () => {
    const alley = findProject('alleydata')!;
    expect(alley.domains).toEqual(['Healthcare']);
    expect(alley.screenshots).toHaveLength(8);
    expect(alley.highlights!.length).toBeGreaterThanOrEqual(8);
    expect(new Set(alley.highlights!.map(h => h.title)).size).toBe(alley.highlights!.length);
    expect(alley.architecture!.layers.map(l => l.label)).toContain('Staff menu');
    expect(alley.appStore).toBe('https://apps.apple.com/us/app/alley-data/id1367464100');
    expect(alley.playStore).toBe('https://play.google.com/store/apps/details?id=com.datallc.alley');
  });

  it('keeps the demo sign-in screen, with its sample email, out of the public screenshots', () => {
    for (const shot of findProject('alleydata')!.screenshots!) expect(shot.src).not.toMatch(/sign-?in|login/);
  });

  it('gives every screenshot shown in a teaser or featured card a thumbnail, except the transparent XTS dashboard', () => {
    for (const slug of ['shramlekha', 'xtsapp', 'bullforce', 'alleydata']) {
      for (const shot of findProject(slug)!.screenshots!) {
        if (shot.src.endsWith('/dashboard.png')) expect(shot.thumb).toBeUndefined();
        else expect(shot.thumb, `${slug}: ${shot.src}`).toBeDefined();
      }
    }
  });

  it('presents Shramlekha as a live App Store app with its features, screenshots, flow and architecture', () => {
    const app = findProject('shramlekha')!;
    expect(app.status).toBe('Live');
    expect(app.appStore).toBe('https://apps.apple.com/us/app/shramlekha/id6804784281');
    expect(app.link).toBe('https://abhaykorat.com/ShramlekhaApp/');
    expect(app.screenshots).toHaveLength(8);
    for (const shot of app.screenshots!) {
      expect(existsSync(`public${shot.src}`), shot.src).toBe(true);
      expect(existsSync(`public${shot.thumb}`), shot.thumb).toBe(true);
    }
    expect(app.highlights!.length).toBeGreaterThanOrEqual(10);
    expect(new Set(app.highlights!.map(h => h.title)).size).toBe(app.highlights!.length);
    expect(app.flow!.steps).toHaveLength(5);
    expect(app.architecture!.layers.length).toBeGreaterThanOrEqual(5);
    expect(app.notice).toMatch(/estimates/i);
  });

  it('presents SurgiNav XR as a Healthcare prototype, with an honest notice and its results chart', () => {
    const nav = findProject('surginav-xr')!;
    expect(nav.domains).toContain('Healthcare');
    expect(nav.status).toBe('Prototype');
    expect(nav.notice).toMatch(/not a medical device/i);
    expect(nav.flow!.steps).toHaveLength(5);
    expect(nav.architecture!.layers.length).toBeGreaterThanOrEqual(5);
    expect(new Set(nav.highlights!.map(h => h.title)).size).toBe(nav.highlights!.length);
    for (const figure of nav.figures!) expect(existsSync(`public${figure.src}`), figure.src).toBe(true);
  });

  it('shows only drawings for SurgiNav XR, never volunteers\' photos (the consent note promises they are not published)', () => {
    for (const shot of findProject('surginav-xr')!.screenshots!) expect(shot.src).toMatch(/\.svg$/);
  });
});
