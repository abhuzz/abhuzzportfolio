// Fetches live data for the site at build time: public GitHub activity and
// App Store details for the apps in src/content/projects.ts. It writes
// src/content/generated/live.json (and app icons to public/live/), which the
// pages read like any other content. Nothing is fetched in the visitor's
// browser.
//
// It never fails the build: if a source can't be reached, the last data saved
// for it is kept, or that part of the site is simply hidden.
// Set SKIP_LIVE=1 to skip fetching (offline work). In CI, GITHUB_TOKEN raises
// GitHub's rate limit.
import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { existsSync } from 'node:fs';

const GITHUB_USER = 'abhuzz';
const OUT_FILE = 'src/content/generated/live.json';
const ICON_DIR = 'public/live';
const RECENT_REPOS = 6;
const TIMEOUT_MS = 10_000;
const HEADERS = { 'User-Agent': 'portfolio-build-script', Accept: 'application/json' };

const previous = existsSync(OUT_FILE) ? JSON.parse(await readFile(OUT_FILE, 'utf8')) : { github: null, appStore: {} };

async function getJson(url, headers = HEADERS) {
  const response = await fetch(url, { headers, signal: AbortSignal.timeout(TIMEOUT_MS) });
  if (!response.ok) throw new Error(`${response.status} ${response.statusText} for ${url}`);
  return response.json();
}

async function fetchGithub() {
  const headers = { ...HEADERS, Accept: 'application/vnd.github+json' };
  if (process.env.GITHUB_TOKEN) headers.Authorization = `Bearer ${process.env.GITHUB_TOKEN}`;

  const user = await getJson(`https://api.github.com/users/${GITHUB_USER}`, headers);
  const repos = [];
  for (let page = 1; page <= 5; page++) {
    const batch = await getJson(`https://api.github.com/users/${GITHUB_USER}/repos?per_page=100&sort=pushed&page=${page}`, headers);
    repos.push(...batch);
    if (batch.length < 100) break;
  }
  const own = repos.filter(r => !r.fork && !r.private);
  const recent = own
    .filter(r => !r.archived)
    .sort((a, b) => b.pushed_at.localeCompare(a.pushed_at))
    .slice(0, RECENT_REPOS)
    .map(r => ({
      name: r.name,
      description: r.description ?? '',
      language: r.language ?? '',
      stars: r.stargazers_count,
      url: r.html_url,
      pushedAt: r.pushed_at,
    }));

  return {
    username: user.login,
    profileUrl: user.html_url,
    ownRepos: own.length,
    followers: user.followers,
    memberSince: user.created_at.slice(0, 4),
    recent,
  };
}

async function fetchAppStore() {
  // Every App Store link in the project list, with its country.
  const projectsSource = await readFile('src/content/projects.ts', 'utf8');
  const apps = new Map();
  for (const [, country, id] of projectsSource.matchAll(/https:\/\/apps\.apple\.com\/([a-z]{2})\/app\/[^'"\s]*?\/id(\d+)/g)) {
    apps.set(id, country);
  }

  await mkdir(ICON_DIR, { recursive: true });
  const result = {};
  for (const [id, country] of apps) {
    try {
      const data = await getJson(`https://itunes.apple.com/lookup?id=${id}&country=${country}`);
      const app = data.results?.[0];
      if (!app) throw new Error('not found');

      // Keep a copy of the icon, so visitors' browsers never call Apple.
      let icon = null;
      if (app.artworkUrl100) {
        const response = await fetch(app.artworkUrl100.replace('100x100bb', '128x128bb'), { signal: AbortSignal.timeout(TIMEOUT_MS) });
        if (response.ok) {
          await writeFile(`${ICON_DIR}/${id}.jpg`, Buffer.from(await response.arrayBuffer()));
          icon = `/live/${id}.jpg`;
        }
      }

      result[id] = {
        name: app.trackName,
        version: app.version,
        updatedAt: app.currentVersionReleaseDate,
        rating: app.userRatingCount > 0 ? Math.round(app.averageUserRating * 10) / 10 : null,
        ratingCount: app.userRatingCount ?? 0,
        genre: app.primaryGenreName,
        icon,
        url: app.trackViewUrl,
      };
    } catch (error) {
      console.warn(`live data: App Store ${id} skipped (${error.message})`);
      if (previous.appStore?.[id]) result[id] = previous.appStore[id];
    }
  }
  return result;
}

const live = { fetchedAt: new Date().toISOString(), github: previous.github ?? null, appStore: previous.appStore ?? {} };

if (process.env.SKIP_LIVE) {
  console.log('live data: SKIP_LIVE is set, keeping the saved data');
} else {
  try {
    live.github = await fetchGithub();
    console.log(`live data: GitHub ${live.github.ownRepos} repositories`);
  } catch (error) {
    console.warn(`live data: GitHub skipped (${error.message})`);
  }
  live.appStore = await fetchAppStore();
  console.log(`live data: App Store ${Object.keys(live.appStore).length} apps`);
}

await mkdir('src/content/generated', { recursive: true });
await writeFile(OUT_FILE, `${JSON.stringify(live, null, 2)}\n`);
