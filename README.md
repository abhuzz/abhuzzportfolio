# Abhay Korat: Portfolio

> **Lead Software Engineer | Mobile App Architect**
> Portfolio of Abhay Korat: Flutter, iOS (Swift, SwiftUI) and Android (Kotlin) apps, fintech and multi-tenant SaaS.

**Live site:** [abhaykorat.com](https://abhaykorat.com)

The same repository also hosts the [Sundarkand Path](https://abhaykorat.com/SundarkandPath/),
[Shramlekha](https://abhaykorat.com/ShramlekhaApp/) and [LekhaSheet](https://abhaykorat.com/LekhaSheet/) app websites, which are plain static pages in `public/`.

---

## Contents

- [What's in the site](#whats-in-the-site)
- [Tech stack](#tech-stack)
- [Getting started](#getting-started)
- [Editing content](#editing-content)
- [How it works](#how-it-works)
- [Testing and checks](#testing-and-checks)
- [Deployment](#deployment)
- [Project structure](#project-structure)
- [Contact](#contact)

---

## What's in the site

| Page | Address | What it shows |
|---|---|---|
| Home | `/` | Hero, key stats (years of experience worked out automatically), CV and cover letter downloads |
| About | `/about` | Summary, core competencies, skills, domains, education |
| Experience | `/experience` | Career timeline |
| Projects | `/projects` | Featured apps with filters by stack and domain (`?stack=flutter&domain=fintech`), live App Store details, and recent GitHub activity |
| Project | `/projects/<slug>` | One app: screenshots, features, tech stack, related projects, previous and next |
| Contributions | `/contributions` | Curated learning resources with search (`?q=`) and topic filter (`?topic=`), paginated (`?page=N`) |
| Contact | `/contact` | "How I can help" services, contact details and a validated contact form |

Every page has its own URL, title, description and share preview, and is delivered as ready-made HTML.

## Tech stack

- **React 19** and **TypeScript**, built with **Vite 7**
- **react-router 7** for page addresses and links
- **lucide-react** icons
- Plain CSS (`src/styles/`), with colour tokens in `tokens.css`
- **FormSubmit** for the contact form (no backend)
- **Vitest** and **Testing Library** for unit and component tests, **Playwright** for browser tests,
  **Lighthouse CI** for performance, accessibility, best practices and SEO
- Hosted on **GitHub Pages**

## Getting started

Requires Node 22.12 or later; CI uses the version in `.nvmrc` (24).

```bash
npm install
npm run dev        # fetch live data, then start the dev server at http://localhost:5173
```

| Command | What it does |
|---|---|
| `npm run dev` | Development server with hot reload |
| `npm run build` | Production build into `dist/` (see [How it works](#how-it-works)) |
| `npm run preview` | Serve `dist/` locally |
| `npm run lint` | ESLint |
| `npm test` | Unit and component tests (Vitest) |
| `npm run test:watch` | The same, re-running on change |
| `npm run test:e2e` | Browser smoke tests against `dist/` (run `npm run build` first) |

To skip fetching live data (offline work): `SKIP_LIVE=1 npm run build`.
Behind an HTTP proxy, Node 24+ needs `NODE_USE_ENV_PROXY=1` to fetch.

## Editing content

Text and data live in `src/content/`, so most changes don't touch any page code.

| To change | Edit |
|---|---|
| Projects | `src/content/projects.ts`: each needs a `slug` (its address) and `domains`; the stack filter is worked out from `tags`, and App Store links get live details automatically. A new project gets its own pre-rendered page and sitemap entry. Optional fields make a richer page: `screenshots`, `highlights` (icon cards), `flow` (a numbered journey, such as onboarding), `architecture` (a layered diagram), `appStore` and `playStore` (store badges), and `figures` (a captioned chart in a Results section), `notice` (an honest note under the description), and `featured: true` (a wide card first on Projects and a teaser on Home; XTS, BullForce, SurgiNav XR and Alley Data are featured). |
| Jobs | `src/content/experience.ts` (the earliest start date sets "years of experience") |
| Skills | `src/content/skills.ts` |
| Learning resources | `src/content/contributions.ts` (newest first; `topics` feed the topic filter) |
| Services on Contact | `src/content/services.ts` |
| Email, phone, links, form address, booking link | `src/content/site.ts` |
| Page titles and descriptions | `src/app/pages.ts` |
| Brand colours | `src/styles/tokens.css` |

**Adding a page:** add it to `src/app/pages.ts` (path, menu label, title, description) and to
`src/app/routes.tsx`. The menu, page title, pre-rendered HTML and sitemap all follow.

**Contact form settings** (`src/content/site.ts`):

- `FORM_ENDPOINT`: FormSubmit can give you a random alias for your address ("Hide your email" at
  formsubmit.co). Put it here in place of the address so the address isn't in the site's code.
- `BOOKING_URL`: a Cal.com or Calendly link. While it's empty, the "Book a call" button is hidden.

## How it works

### Pages and pre-rendering

`npm run build` runs four steps:

1. `scripts/fetch-live.mjs` fetches live data (below).
2. `vite build` builds the browser app into `dist/`.
3. `vite build --ssr src/entry-server.tsx` builds a copy of the app that can render to HTML.
4. `scripts/prerender.mjs` writes `dist/<page>/index.html` for every page and project, with the content already in
   the HTML plus its title, description, canonical link, Open Graph and Twitter tags, and structured
   data (`Person` on the home page, a breadcrumb on project pages, `MobileApplication` for App Store apps). It also rewrites the portfolio pages in `dist/sitemap.xml`;
   other entries come from `public/sitemap.xml` unchanged, so don't add portfolio pages there.

In the browser React attaches to that HTML (`hydrateRoot` in `src/main.tsx`). Code that runs while a
page renders must give the same result on the server and in the browser: no `window`, `document`,
`Math.random()` or "now" outside effects. Dates come from the build date instead.

### Live data and computed stats

- `scripts/fetch-live.mjs` fetches public GitHub activity for `abhuzz` and App Store details for every
  `apps.apple.com` link in `src/content/projects.ts`. It writes `src/content/generated/live.json` and
  app icons in `public/live/` (both git-ignored). Visitors' browsers never call GitHub or Apple.
- If a source can't be reached, the last saved data is kept, or that section is hidden. The build
  never fails because of it.
- Years of experience and the footer year come from `src/content/stats.ts`.
- The deploy workflow also runs every night, so this data stays current without a commit.

### Motion

- **Starfield** (`src/magic/`): a canvas behind every page. Stars twinkle, drift with the mouse and
  move at different speeds as you scroll, with the odd shooting star. The drawing code is a separate
  small download that loads after the page is on screen, and it pauses while the tab is hidden.
- **Scroll reveals** (`src/styles/motion.css`): cards rise in as they scroll into view, using CSS
  scroll-driven animations (no JavaScript). Browsers without them show the cards normally.
- **Page transitions**: links use react-router's `viewTransition`, so pages cross-fade with the
  View Transitions API where supported. The navigation bar stays still.
- **Reduced motion**: when the visitor's system asks for less motion, the stars hold still, the
  custom cursor is off, and CSS animations, reveals and transitions are switched off
  (`useReducedMotion` in `src/hooks/`). The browser tests check this mode.

### Interactive features

- **Skill constellations** (About, `src/magic/SkillConstellation.tsx`): each skill area is a
  constellation and each skill a star. Choosing one draws its lines and lists its skills. The full
  list stays in the page under "All skills as a list".
- **Warp timeline** (Experience, `src/magic/WarpTimeline.tsx`): a glowing line draws down the page as
  you scroll and lights each role's start year as it passes.
- **Command palette**: press ⌘K (Ctrl+K) or `/` anywhere, or use Search in the navigation bar, to
  jump to a page, project, job or skill, copy the email, download the CV or switch theme. Its
  commands are built from the content files (`src/magic/commands.ts`).
- **Themes**: Deep Space (dark, the default) and Nebula Light, switched from the navigation bar or the
  palette and remembered in `localStorage` (`src/app/theme.ts`). A small script in `index.html` applies
  the saved theme before the first paint. Light-theme colours are in `src/styles/theme-light.css`.

### Contact form

`src/components/ContactForm.tsx`, with the rules in `src/lib/contactForm.ts`:

- checks each field when you leave it, and every field on submit, and moves focus to the first problem
- a hidden `_honey` field catches bots (FormSubmit drops those messages)
- clear messages if sending fails, with the email address as a fallback

### Images

Project screenshots live in `public/projects/<project>/`. Keep them near the size they are shown (about 400 px wide); a very tall full-page capture should be cut at phone-screen height. Featured projects also need a small copy (about 240 px wide, set as `thumb` on the screenshot in `projects.ts`) in `public/projects/<project>/thumbs/`: the Home teasers and the featured cards use those, which keeps Home light.

Keep pictures close to the size they're shown at. The favicon is a 48 px copy (`favicon-48.png`) and the
home picture a 560 px WebP copy (`spaceprofile-560.webp`, 52 KB instead of 296 KB as a PNG); the full-size originals stay in `public/` for the
share preview and other uses. Contribution pictures are 280 px copies (`*-280.png`, twice the 140 px they
are shown at); give each one's `imageWidth` and `imageHeight` in `src/content/contributions.ts`.
Lighthouse in the PR check warns when a page grows past 1.6 MB.

## Testing and checks

| Check | Where | Runs |
|---|---|---|
| Lint | `eslint.config.js` | `npm run lint`, PR check |
| Unit and component tests | `src/**/*.test.ts(x)` | `npm test`, PR check |
| Browser smoke tests (desktop and phone) | `e2e/` | `npm run test:e2e`, PR check |
| Lighthouse | `lighthouserc.json` | PR check |

The browser tests check that every page is pre-rendered, loads and hydrates without console errors,
that links move between pages without reloading, and that the contact form validates and sends (the
form service is answered by the test, so no real message goes out). They also check the LekhaSheet pages: titles,
heading order, links, images, page weight and the sample sheet. Locally they use your installed
Google Chrome; CI installs Playwright's Chromium.

Lighthouse runs on all six pages, some project pages and the LekhaSheet site, and fails the PR if performance drops below 0.6, accessibility below
0.9, or best practices or SEO below 0.95. Reports are uploaded as a `test-reports` artifact.

## The portfolio PDF

`public/Portfolio_Abhay_Korat.pdf` is linked from the Projects page and is a Pages export. Its cover and page 4
(Legacy Vault, achievements, latest project) are the original export; pages 2 and 3 (the projects lists) and the last
three pages (featured XTS, BullForce and Alley Data) were rebuilt as HTML with the same fonts and spliced in, so the page
numbers in the footers still run in order. If a project changes, update its entry on page 2 or 3 and its featured page, and
keep the links intact. The screenshots on the featured pages are small copies (about 220 px wide) to keep the file light.

## Deployment

- **`.github/workflows/deploy.yml`** builds and deploys to GitHub Pages on every push to `main`, when
  run by hand, and every night at 02:30 UTC.
- **`.github/workflows/pr-check.yml`** runs on pull requests into `main`: lint, tests, build, app-page
  and link checks, browser tests and Lighthouse, then uploads the built site as a downloadable preview.
  Nothing is deployed from a PR.

`dist/` is not committed; the workflows build it.

## Project structure

```
├── public/                    Static files served as-is
│   ├── SundarkandPath/        Sundarkand Path app website
│   ├── LekhaSheet/            LekhaSheet app website (landing, support, privacy, terms)
│   ├── ShramlekhaApp/         Shramlekha app website (generated, see tools/shramlekha-site)
│   ├── *.pdf                  CV, cover letter, portfolio
│   └── sitemap.xml, robots.txt, CNAME, 404.html
├── src/
│   ├── main.tsx               Browser entry: router, styles, hydration
│   ├── entry-server.tsx       Build-time entry used to pre-render HTML
│   ├── app/                   Page list, routes, layout, SEO tags
│   ├── pages/                 One file per page
│   ├── components/            Shared pieces (cards, navigation, contact form, live data)
│   ├── content/               All text and data (see Editing content)
│   ├── lib/                   Logic kept apart for testing (contact form)
│   ├── magic/                 Starfield (component and drawing code)
│   ├── hooks/                 useReducedMotion, useHydrated, useFilterParam
│   ├── styles/                CSS, imported in order by styles/index.css
│   └── test/                  Test setup
├── e2e/                       Playwright browser tests
├── scripts/                   fetch-live.mjs, prerender.mjs
├── tools/shramlekha-site/     Generator for the Shramlekha website
├── lighthouserc.json          Lighthouse CI settings
├── playwright.config.ts       Browser test settings
├── vitest.config.ts           Unit test settings
└── vite.config.ts             Build settings
```

## Contact

- **Email:** [koratabhaym@gmail.com](mailto:koratabhaym@gmail.com)
- **LinkedIn:** [linkedin.com/in/abhaykorat](https://linkedin.com/in/abhaykorat)
- **GitHub:** [github.com/abhuzz](https://github.com/abhuzz)
- **Location:** Surat, Gujarat, India

## License

The code is open for reference. The written content, photos and documents describe my own career,
so please don't reuse them as your own.
