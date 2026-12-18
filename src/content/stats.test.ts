import { describe, expect, it } from 'vitest';
import { startOf, yearsSince } from './stats';

describe('stats', () => {
  it('reads the start month and year of a job period', () => {
    expect(startOf('Apr 2014 – Jan 2017')).toEqual({ year: 2014, month: 3 });
    expect(startOf('September 2020 – Present')).toEqual({ year: 2020, month: 8 });
    expect(startOf('Present')).toBeNull();
  });

  it('counts whole years from the earliest job', () => {
    const periods = ['Jan 2026 – Present', 'Apr 2014 – Jan 2017', 'Sep 2020 – May 2022'];
    expect(yearsSince(periods, new Date('2026-12-18T00:00:00Z'))).toBe(12);
    expect(yearsSince(periods, new Date('2027-03-31T00:00:00Z'))).toBe(12);
    expect(yearsSince(periods, new Date('2027-04-01T00:00:00Z'))).toBe(13);
  });

  it('gives 0 without any dates', () => {
    expect(yearsSince([], new Date())).toBe(0);
  });
});
