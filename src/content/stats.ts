// Numbers worked out from the content instead of typed by hand, so they stay
// right as time passes and jobs are added. Each nightly rebuild refreshes them.
import { experiences } from './experience';
import { BUILD_DATE } from './live';

const MONTHS = ['jan', 'feb', 'mar', 'apr', 'may', 'jun', 'jul', 'aug', 'sep', 'oct', 'nov', 'dec'];

/** "Apr 2014 – Jan 2017" → { year: 2014, month: 3 }, or null if there's no "Mon YYYY". */
export function startOf(period: string): { year: number; month: number } | null {
  const match = period.toLowerCase().match(/([a-z]{3})[a-z]* (\d{4})/);
  if (!match || !MONTHS.includes(match[1])) return null;
  return { year: Number(match[2]), month: MONTHS.indexOf(match[1]) };
}

/** Whole years from the earliest period's start to `date`. */
export function yearsSince(periods: string[], date: Date): number {
  const starts = periods.map(startOf).filter((d): d is { year: number; month: number } => d !== null);
  if (!starts.length) return 0;
  const first = starts.sort((a, b) => a.year - b.year || a.month - b.month)[0];
  const months = (date.getUTCFullYear() - first.year) * 12 + (date.getUTCMonth() - first.month);
  return Math.max(0, Math.floor(months / 12));
}

/** Whole years since the first job began, e.g. 12 (shown as "12+"). */
export const YEARS_OF_EXPERIENCE = yearsSince(experiences.map(job => job.period), BUILD_DATE);

/** Year shown in the footer. */
export const BUILD_YEAR = BUILD_DATE.getUTCFullYear();
