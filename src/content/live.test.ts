import { describe, expect, it } from 'vitest';
import { appStoreInfo, formatDay, formatMonth } from './live';

describe('live data helpers', () => {
  it('formats dates the same way everywhere (UTC, en-GB)', () => {
    expect(formatMonth('2026-10-05T23:30:00Z')).toBe('Oct 2026');
    expect(formatDay('2026-12-18T15:46:26Z')).toBe('18 Dec 2026');
  });

  it('ignores links that are not App Store app pages', () => {
    expect(appStoreInfo(undefined)).toBeNull();
    expect(appStoreInfo('https://bullforce.co')).toBeNull();
  });
});
