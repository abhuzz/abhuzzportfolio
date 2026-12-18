// Numbers worked out from the content instead of typed by hand, so they stay
// right as time passes and jobs are added. Each nightly rebuild refreshes them.
import { experiences } from './experience';
import { BUILD_DATE } from './live';

const MONTHS = ['jan', 'feb', 'mar', 'apr', 'may', 'jun', 'jul', 'aug', 'sep', 'oct', 'nov', 'dec'];

// "Apr 2014 – Jan 2017" → April 2014
const startOf = (period: string) => {
  const match = period.toLowerCase().match(/([a-z]{3})[a-z]* (\d{4})/);
  if (!match) return null;
  return { year: Number(match[2]), month: MONTHS.indexOf(match[1]) };
};

const careerStart = experiences
  .map(job => startOf(job.period))
  .filter((d): d is { year: number; month: number } => d !== null && d.month >= 0)
  .sort((a, b) => a.year - b.year || a.month - b.month)[0];

const monthsWorked =
  (BUILD_DATE.getUTCFullYear() - careerStart.year) * 12 + (BUILD_DATE.getUTCMonth() - careerStart.month);

/** Whole years since the first job began, e.g. 12 (shown as "12+"). */
export const YEARS_OF_EXPERIENCE = Math.floor(monthsWorked / 12);

export const CAREER_START_YEAR = careerStart.year;

/** Year shown in the footer. */
export const BUILD_YEAR = BUILD_DATE.getUTCFullYear();
