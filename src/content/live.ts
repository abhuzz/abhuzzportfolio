// Live data fetched at build time by scripts/fetch-live.mjs. Every page reads
// it from here; when a source couldn't be reached its part is null or empty,
// and the pages leave that part out.
import data from './generated/live.json';

export interface GithubRepo {
  name: string;
  description: string;
  language: string;
  stars: number;
  url: string;
  pushedAt: string;
}

export interface GithubData {
  username: string;
  profileUrl: string;
  ownRepos: number;
  followers: number;
  memberSince: string;
  recent: GithubRepo[];
}

export interface AppStoreData {
  name: string;
  version: string;
  updatedAt: string;
  rating: number | null;
  ratingCount: number;
  genre: string;
  icon: string | null;
  url: string;
}

interface LiveData {
  fetchedAt: string;
  github: GithubData | null;
  appStore: Record<string, AppStoreData>;
}

export const live = data as LiveData;

// The moment the site was built. Pages use it instead of "now", so the
// pre-rendered HTML and the browser always show the same numbers.
export const BUILD_DATE = new Date(live.fetchedAt);

// App Store details for a link such as https://apps.apple.com/in/app/agrimedia/id1434653553
export const appStoreInfo = (url: string | undefined): AppStoreData | null => {
  const id = url?.match(/apps\.apple\.com\/[a-z]{2}\/app\/[^/]*\/id(\d+)/)?.[1];
  return (id && live.appStore[id]) || null;
};

// "Oct 2026", the same on the server and in every browser.
export const formatMonth = (iso: string) =>
  new Intl.DateTimeFormat('en-GB', { month: 'short', year: 'numeric', timeZone: 'UTC' }).format(new Date(iso));

export const formatDay = (iso: string) =>
  new Intl.DateTimeFormat('en-GB', { day: 'numeric', month: 'short', year: 'numeric', timeZone: 'UTC' }).format(new Date(iso));
