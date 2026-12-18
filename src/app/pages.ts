// The site's pages, in menu order. The menu, the browser-tab titles, the
// pre-rendered HTML (scripts/prerender.mjs) and the sitemap all read this list.
import { YEARS_OF_EXPERIENCE } from '../content/stats';

export const SITE_TITLE = 'Abhay Korat | Lead Mobile Engineer';

export const PAGES = [
  {
    path: '/',
    label: 'Home',
    title: SITE_TITLE,
    description:
      `Portfolio of Abhay Korat, Lead Software Engineer and Mobile App Architect with ${YEARS_OF_EXPERIENCE}+ years in iOS (Swift, SwiftUI), Flutter and Android, building fintech and multi-tenant SaaS apps.`,
  },
  {
    path: '/about',
    label: 'About',
    title: 'About | Abhay Korat',
    description:
      `About Abhay Korat: ${YEARS_OF_EXPERIENCE}+ years in mobile engineering, 8+ in iOS and 7+ leading teams. Skills in Swift, SwiftUI, Flutter, Kotlin, Clean Architecture, CI/CD, payments and security.`,
  },
  {
    path: '/experience',
    label: 'Experience',
    title: 'Experience | Abhay Korat',
    description:
      "Abhay Korat's career: lead and architect roles building white-label fintech, multi-tenant SaaS and enterprise mobile apps in Flutter, Swift and Kotlin since 2014.",
  },
  {
    path: '/projects',
    label: 'Projects',
    title: 'Projects | Abhay Korat',
    description:
      'Apps built by Abhay Korat: Sundarkand for iPhone, Apple Watch and Wear OS, the SurgiNav XR Android prototype, LekhaSheet, and fintech trading and onboarding platforms.',
  },
  {
    path: '/contributions',
    label: 'Contributions',
    title: 'Contributions | Abhay Korat',
    description:
      'Curated learning resources for Swift, SwiftUI, Flutter, Kotlin and algorithms, picked by Abhay Korat for developers who want to keep learning.',
  },
  {
    path: '/contact',
    label: 'Contact',
    title: 'Contact | Abhay Korat',
    description:
      'Contact Abhay Korat, Lead Mobile Engineer in Surat, India, about mobile architecture, Flutter or native iOS and Android work, and team leadership.',
  },
] as const;
