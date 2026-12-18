import { describe, expect, it } from 'vitest';
import { buildCommands, filterCommands } from './commands';
import { PAGES } from '../app/pages';
import { projects } from '../content/projects';

describe('command palette commands', () => {
  const commands = buildCommands('dark');

  it('offers every page and opens every project on its own page', () => {
    for (const page of PAGES) expect(commands).toContainEqual(expect.objectContaining({ kind: 'navigate', to: page.path }));
    for (const project of projects) {
      expect(commands).toContainEqual(expect.objectContaining({ title: project.title, to: `/projects/${project.slug}` }));
    }
  });

  it('names the theme you would switch to', () => {
    expect(buildCommands('dark').find(c => c.kind === 'toggle-theme')?.title).toMatch(/Nebula Light/);
    expect(buildCommands('light').find(c => c.kind === 'toggle-theme')?.title).toMatch(/Deep Space/);
  });

  it('shows pages and actions before anything is typed', () => {
    const groups = new Set(filterCommands(commands, '').map(c => c.group));
    expect([...groups].sort()).toEqual(['Actions', 'Pages']);
  });

  it('needs every typed word to match, and ranks title matches first', () => {
    const results = filterCommands(commands, 'flutter');
    expect(results.length).toBeGreaterThan(3);
    expect(results[0].title.toLowerCase()).toContain('flutter');
    expect(filterCommands(commands, 'flutter fintech').every(c => /flutter/i.test(`${c.title} ${c.keywords}`) && /fintech/i.test(`${c.title} ${c.keywords}`))).toBe(true);
    expect(filterCommands(commands, 'zzqx')).toEqual([]);
  });

  it('finds the theme switch by either theme name', () => {
    for (const theme of ['dark', 'light'] as const) {
      const list = buildCommands(theme);
      expect(filterCommands(list, 'nebula').some(c => c.kind === 'toggle-theme')).toBe(true);
      expect(filterCommands(list, 'deep space').some(c => c.kind === 'toggle-theme')).toBe(true);
    }
  });
});
