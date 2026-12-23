export type Domain =
  | 'Fintech'
  | 'Business & Productivity'
  | 'Health & Lifestyle'
  | 'Devotional'
  | 'Social & Consumer'
  | 'XR & Computer Vision'
  | 'Agritech';

export type Stack = 'Swift / iOS' | 'Kotlin / Android' | 'Flutter' | 'Watch apps';

export type ProjectStatus = 'Live' | 'Coming soon' | 'Prototype';

export interface Screenshot {
  src: string;
  alt: string;
  width: number;
  height: number;
}

export type HighlightIcon = 'layers' | 'shield' | 'building' | 'split' | 'palette' | 'radio' | 'activity';

// One point in a project's "Highlights" section: an icon, a short title and a sentence.
export interface Highlight {
  icon: HighlightIcon;
  title: string;
  text: string;
}

export type LayerTone = 'blue' | 'cyan' | 'green' | 'amber' | 'slate';

// One layer of the architecture diagram, drawn top to bottom.
export interface ArchitectureLayer {
  label: string;
  note?: string;
  tone: LayerTone;
  items: string[];
}

export interface Architecture {
  title: string;
  summary: string;
  layers: ArchitectureLayer[];
}

export interface Project {
  slug: string;
  title: string;
  description: string;
  features: string[];
  tags: string[];
  domains: Domain[];
  status?: ProjectStatus;
  highlight?: string;
  link?: string;
  appStore?: string;
  screenshots?: Screenshot[];
  /** Shown first on the Projects page, as a wide card, and as a teaser on Home. */
  featured?: boolean;
  highlights?: Highlight[];
  architecture?: Architecture;
}

export const projects: Project[] = [
  {
    slug: 'sundarkand',
    title: 'Sundarkand',
    domains: ['Devotional'],
    status: 'Live',
    screenshots: [
      { src: '/SundarkandPath/img/screen-home.jpg', alt: 'Home screen with Jai Shri Ram, the diya and Prepare for Path', width: 570, height: 1240 },
      { src: '/SundarkandPath/img/screen-prep.jpg', alt: 'Preparation checklist with Snan and clean clothes ticked', width: 570, height: 1240 },
      { src: '/SundarkandPath/img/screen-path_meaning.jpg', alt: 'A chhand with its English meaning, highlighted', width: 570, height: 1240 },
      { src: '/SundarkandPath/img/screen-path_hindi.jpg', alt: 'Reading along with the current verse glowing', width: 570, height: 1240 },
      { src: '/SundarkandPath/img/screen-sync.jpg', alt: 'Follow external audio from YouTube or Spotify', width: 570, height: 1240 },
      { src: '/SundarkandPath/img/screen-languages.jpg', alt: 'Choosing a reading script: Devanagari, Bengali, Assamese, Gurmukhi', width: 570, height: 1240 },
    ],
    description: 'Devotional Sundarkand Path app for iPhone, iPad and Apple Watch, with Android phones, tablets and Wear OS watches coming to Google Play: the complete Sundarkand Path with Hanuman Chalisa and Aarti, guided recitation, meanings and gentle Brahma Muhurta reminders.',
    features: [
      'Complete Sundarkand, Hanuman Chalisa and Aarti with Hindi and English meanings',
      'Guided recitation that highlights and scrolls verse by verse, or follows any singer',
      'Read in 15 scripts: 10 Indian scripts plus Roman, German, French, Danish and Russian transliteration',
      'Watch apps for Apple Watch (SwiftUI) and Wear OS (Jetpack Compose): live verse and remote control from the wrist, offline reader, 108-bead jaap mala and dhyan',
      'Phone ⇄ watch sync over WatchConnectivity (iOS) and the Wearable Data Layer (Android)',
      'Tuesday and Saturday 4 AM reminders, meditation mode (Focus / Do Not Disturb), child lock and Siri / Shortcuts actions',
      'Release hardening: R8 shrinking and Dart obfuscation, with private symbols for crash reports'
    ],
    tags: ['Flutter', 'Dart', 'SwiftUI', 'watchOS', 'Kotlin', 'Jetpack Compose', 'Wear OS', 'WatchConnectivity', 'Wearable Data Layer', 'App Intents', 'Provider', 'Text-to-Speech', 'Local Notifications', 'R8'],
    highlight: 'iPhone · iPad · Apple Watch · Android · Wear OS',
    link: 'https://abhaykorat.com/SundarkandPath/',
    appStore: 'https://apps.apple.com/us/app/sundarkand-path/id6836735500'
  },
  {
    slug: 'shramlekha',
    title: 'Shramlekha',
    domains: ['Business & Productivity'],
    status: 'Coming soon',
    description: 'Shramlekha (Majdoor Khata) is a labour attendance and payroll app for small businesses, contractors, factories and farmers. It records daily attendance (hajri), overtime, advances (upad) and payments, works out every worker\'s balance, and shares PDF salary slips on WhatsApp in English, Hindi or Gujarati. It works offline.',
    features: [
      'Daily attendance (present, half day, absent), overtime and shifts, piece rate and extra machine pay',
      'Advances (upad) khata, payments and running balance for every worker',
      'Month-end payroll sheet and PDF salary slips shared on WhatsApp',
      'English, Hindi and Gujarati, with separate pages for India, the United States and the United Kingdom',
      'Works offline; records are encrypted on the phone, with no ads',
      'Pro: voice entry, home-screen widget, Apple Watch app and automatic backups',
      'Business: AI attendance-card scanning with monthly AI credits, and teams'
    ],
    tags: ['Flutter', 'Dart', 'watchOS', 'Offline-first', 'Encrypted Storage', 'PDF', 'Localization', 'Voice Entry', 'AI Card Scan'],
    highlight: 'iPhone · Apple Watch · Coming soon to the App Store',
    link: 'https://abhaykorat.com/ShramlekhaApp/',
    screenshots: [
      { src: '/ShramlekhaApp/assets/shots/01_home.jpg', alt: 'All your sites', width: 600, height: 1303 },
      { src: '/ShramlekhaApp/assets/shots/02_workers.jpg', alt: 'Workers and balances', width: 600, height: 1303 },
      { src: '/ShramlekhaApp/assets/shots/03_attendance.jpg', alt: "Today's hajri (attendance)", width: 600, height: 1303 },
      { src: '/ShramlekhaApp/assets/shots/06_pay.jpg', alt: 'Pay or give upad (advance)', width: 600, height: 1303 },
      { src: '/ShramlekhaApp/assets/shots/08_money.jpg', alt: 'Money in and out', width: 600, height: 1303 },
      { src: '/ShramlekhaApp/assets/shots/09_payroll.jpg', alt: 'Month-end payroll', width: 600, height: 1303 },
    ]
  },
  {
    slug: 'surginav-xr',
    title: 'SurgiNav XR',
    domains: ['XR & Computer Vision'],
    status: 'Prototype',
    description: 'Native Android engineering prototype for wearable-style navigation and real-time 3D visualization: camera and motion sensors, native C++ computer vision, spatial transforms and OpenGL rendering in a modular Clean Architecture. Simulation only, with synthetic data. Not a medical device and not for clinical use.',
    features: [
      'Camera2 pipeline with bounded frame buffers and latest-frame-wins processing, plus SensorManager acquisition and simulators',
      'C++17 engine over JNI/NDK with OpenCV: ArUco marker detection, pose estimation and chessboard camera calibration',
      'OpenGL ES 3.0 visualization with coordinate axes, reference grid, synthetic instrument and trajectory',
      'Event-driven session and procedure state machines with Room persistence, audit trail and process-death recovery',
      'Multi-module Gradle build with convention plugins, enforced module boundaries and Hilt dependency injection',
      'Diagnostics console with performance metrics, structured logs and sanitized JSON export',
      'JUnit, GoogleTest and Compose UI tests; simulated end-to-end flow verified on 32-bit and 64-bit Android phones'
    ],
    tags: ['Kotlin', 'Java', 'C++', 'Jetpack Compose', 'Camera2', 'SensorManager', 'JNI/NDK', 'CMake', 'OpenCV', 'OpenGL ES 3.0', 'Hilt', 'Room', 'Coroutines', 'Clean Architecture', 'GoogleTest'],
    highlight: 'Android · Engineering Prototype'
  },
  {
    slug: 'lekhasheet',
    title: 'LekhaSheet',
    domains: ['Business & Productivity'],
    status: 'Live',
    description: 'Professional spreadsheet productivity platform that transforms CSV files into editable spreadsheets with Excel-style editing, search, filtering, sorting, and multi-format exports.',
    features: [
      'Import CSV files with smart header detection',
      'Edit spreadsheet cells like Excel with advanced formatting',
      'Search, filter and sort large datasets with 500,000+ rows',
      'Export to Excel, PDF, JSON, JSONL and CSV formats',
      'Batch conversion and professional report generation',
      'Offline-first architecture with local processing',
      'Premium spreadsheet styling and formatting'
    ],
    tags: ['Flutter', 'Dart', 'Hive', 'MVVM', 'Clean Architecture', 'Excel', 'PDF', 'JSON', 'Provider'],
    highlight: 'Featured Product',
    link: 'https://apps.apple.com/us/app/lekha-sheet/id6761659449'
  },
  {
    slug: 'xtsapp',
    title: 'XTSApp',
    domains: ['Fintech'],
    featured: true,
    description: 'Enterprise white-label trading platform for brokers: one mobile codebase that onboards a new broker quickly, switches features on and off by authorisation, and streams live prices, orders, holdings and positions over multiple socket channels.',
    features: [
      'Enterprise mobile system architecture, built for many brokers on one codebase',
      'Features switch on or off dynamically, based on each user\'s authorisation',
      'White-label solution with quick broker onboarding',
      'User onboarding and trading kept apart as logical flavors, each with its own features',
      'Dynamic appearance set up through a modular Firebase configuration',
      'Multiple socket registrations and subscriptions for favourite watchlist stocks, buy-sell status, holdings, positions and scanners',
      'Futures and options on separate, individual sockets: real-time updates for many instrument IDs behind a filter-based screen, for live prices and call-put trading',
      'Buy/sell engine, charting, and holdings and positions tracking',
      'Encrypted local storage and secure session management'
    ],
    tags: ['Flutter', '.NET', 'MySQL', 'Sockets', 'Firebase', 'Clean Architecture', 'BLoC', 'White-label', 'Flavors', 'Feature Flags'],
    highlight: 'Enterprise · White-label · Real-time',
    link: 'https://symphonyfintech.com/xts/',
    screenshots: [
      { src: '/projects/xts/watchlist.png', alt: 'Watchlist of NIFTY 50 stocks with live prices and changes', width: 246, height: 455 },
      { src: '/projects/xts/market-depth.png', alt: 'Market depth: best five buy and sell prices, last traded price and day range', width: 254, height: 451 },
      { src: '/projects/xts/chart.png', alt: 'Interactive candlestick chart with drawing tools', width: 368, height: 418 },
      { src: '/projects/xts/dashboard.png', alt: 'Dashboard with net holdings, asset allocation and position summary', width: 103, height: 204 },
    ],
    highlights: [
      { icon: 'layers', title: 'Enterprise mobile architecture', text: 'Enterprise mobile system architecture, designed for a platform that many brokers build on.' },
      { icon: 'shield', title: 'Authorisation-based features', text: 'Features switch on or off dynamically, depending on what each user is authorised to use.' },
      { icon: 'building', title: 'White-label, quick onboarding', text: 'One solution serves many brokers, and a new broker can be onboarded quickly.' },
      { icon: 'split', title: 'Separate flavors', text: 'User onboarding and trading are separate functional features, kept apart through logical flavors.' },
      { icon: 'palette', title: 'Dynamic appearance', text: 'Each broker\'s look is set up dynamically through a modular Firebase configuration.' },
      { icon: 'radio', title: 'Multiple live sockets', text: 'Several socket registrations and subscriptions power favourite watchlist stocks, buy-sell status, holdings, positions and scanners.' },
      { icon: 'activity', title: 'Live futures and options', text: 'Futures and options run on their own sockets and update in real time for many instrument IDs, with a filter-based screen for live prices and call-put trading.' },
    ],
    architecture: {
      title: 'How it fits together',
      summary: 'From each broker\'s brand down to the live market data, in layers.',
      layers: [
        { label: 'Broker brands', note: 'One white-label codebase', tone: 'blue', items: ['Quick broker onboarding', 'Dynamic appearance (modular Firebase config)', 'Features on or off by authorisation'] },
        { label: 'Flavors', note: 'Logical separation', tone: 'cyan', items: ['User onboarding', 'Trading'] },
        { label: 'Trading features', tone: 'green', items: ['Watchlist', 'Buy / Sell', 'Charts', 'Holdings', 'Positions', 'Scanners'] },
        { label: 'Real-time socket channels', note: 'Multiple registrations and subscriptions', tone: 'amber', items: ['Favourite watchlist stocks', 'Buy-sell status', 'Holdings', 'Positions', 'Scanners'] },
        { label: 'Futures and options', note: 'Separate, individual sockets', tone: 'amber', items: ['Many instrument IDs per update', 'Filter-based screen', 'Live prices', 'Call-put trading'] },
        { label: 'XTS trading platform', note: 'Backend services', tone: 'slate', items: ['Live prices', 'Orders and trades', 'Holdings and positions'] },
      ],
    },
  },
  {
    slug: 'bullforce',
    title: 'BullForce',
    domains: ['Fintech'],
    description: 'Comprehensive fintech platform with KYC/AML onboarding, trading capabilities, and payment processing.',
    features: [
      'Aadhar/PAN/Bank verification for onboarding',
      'UPI/NetBanking/SIP/SWP workflows',
      'Advanced scanners and dynamic market insights',
      'Real-time positions, watchlists, and order book'
    ],
    tags: ['Flutter', '.NET', 'MySQL', 'Sockets', 'CI/CD', 'BLoC', 'Payment Gateways'],
    link: 'https://bullforce.co'
  },
  {
    slug: 'spark-irish',
    title: 'Spark - IRISH',
    domains: ['Fintech'],
    description: 'Dynamic page rendering engine with multi-platform secure authentication and responsive UI/UX.',
    features: [
      'Conditional routing with dynamic page rendering',
      'Microsoft Auth + deep link implementation',
      'Single-space UI layout for multiple device form factors',
      'Code obfuscation and platform-specific security hardening'
    ],
    tags: ['Flutter', 'JavaScript', 'React', 'Swift', 'Kotlin', 'CI/CD', 'MVVM', 'GetX'],
    link: 'https://play.google.com/store/apps/details?id=com.wealthspectrum.app.spark&pcampaignid=web_share'
  },
  {
    slug: 'alleydata',
    title: 'AlleyData',
    domains: ['Health & Lifestyle'],
    description: 'Universal health and fitness application with comprehensive data synchronization and offline capabilities.',
    features: [
      'Health tracking, routine management, and appointments',
      'CoreData synchronization with API responses',
      'Secure session management with notifiers',
      'Universal UI for iPhone and iPad'
    ],
    tags: ['iOS', 'Swift', 'CoreData', 'RxSwift', 'Coredata', 'MVVM', 'CI/CD'],
    link: 'https://alleydata.com/'
  },
  {
    slug: 'knackit',
    title: 'Knackit',
    domains: ['Social & Consumer'],
    description: 'Founding member project with wallet, rewards, and multi-language support.',
    features: [
      'Reduced app size by 50+ MB with native background methods',
      'Wallet, Rewards, Coins, and Transactional modules',
      'Localization for 12 Indian languages',
      'Reusable component library adopted across teams'
    ],
    tags: ['Flutter', 'Swift', 'Kotlin', 'Laravel', 'MongoDB', 'CI/CD', 'Payment Gateways'],
    highlight: 'Founders raised $1.5M funding',
    link: 'https://www.crunchbase.com/organization/knackit'
  },
  {
    slug: 'agrimedia',
    title: 'Agrimedia',
    domains: ['Agritech'],
    description: 'Award-winning application in agriculture sector of India 2019.',
    features: [
      'News module with dynamic images, videos, and deep links',
      'Multilingual support (Hindi, English, Gujarati)',
      'Q&A module for farmers to post and resolve issues',
      'Analytics pipeline for user interactions'
    ],
    tags: ['Swift', 'MVC', 'PHP', 'MySQL'],
    highlight: 'Award-winning app 2019',
    link: 'https://apps.apple.com/in/app/agrimedia/id1434653553'
  },
  {
    slug: 'legacy-vault',
    title: 'Legacy Vault',
    domains: ['Social & Consumer'],
    description: 'Location-based service with real-time tracking and social features.',
    features: [
      'Dynamic map annotations with Google Maps SDK',
      'Offline location tracking with periodic sync',
      'Google Places API check-in/out system',
      'Real-time chat with Socket.io'
    ],
    tags: ['Flutter', 'Swift', 'Kotlin', 'Java', 'MySQL', 'Firebase', 'CI/CD'],
    link: 'https://www.legacyvaultapp.com'
  },
  {
    slug: 'benefact4',
    title: 'Benefact4',
    domains: ['Social & Consumer'],
    description: 'Social donation platform with timeline feeds and media sharing.',
    features: [
      'Donation feed with timeline and multi-layer filters',
      'Widget-based social sharing with screenshot composer',
      'Multipart uploads for media content',
      'Subscription management and analytics tracking'
    ],
    tags: ['Flutter', 'Java', 'MySQL', 'Firebase', 'CI/CD', 'Payment Gateways'],
    link: 'https://www.heeythere.com'
  },
  {
    slug: 'baby-led-weaning-recipes',
    title: 'Baby led weaning guide recipes',
    domains: ['Health & Lifestyle'],
    description: 'Social donation platform with timeline feeds and media sharing.',
    features: [
      'Multi-language localization (DE, FR, EN, IT)',
      'Universal UI for iPhone + iPad',
      'WebKit rendering for WHO nutrition content',
      'In-App Purchases for premium content',
      'Payment processing with Subscription plans (iOS + Android)'
    ],
    tags: ['Swift', 'Localization', 'Auto-layout', 'In-app purchase', 'WebKit', 'Alamofire', 'Coredata'],
    link: 'https://www.babyledrecipes.com/apps.html'
  }
];

// ---------- Lookups used by the pages ----------

export const ALL_DOMAINS: Domain[] = [
  'Fintech',
  'Business & Productivity',
  'Health & Lifestyle',
  'Devotional',
  'Social & Consumer',
  'XR & Computer Vision',
  'Agritech',
];

export const ALL_STACKS: Stack[] = ['Swift / iOS', 'Kotlin / Android', 'Flutter', 'Watch apps'];

// The stack is worked out from the tags, so a new project only needs its tags.
const STACK_TAGS: Record<Stack, string[]> = {
  'Swift / iOS': ['Swift', 'SwiftUI', 'iOS', 'Objective-C'],
  'Kotlin / Android': ['Kotlin', 'Jetpack Compose', 'Android'],
  Flutter: ['Flutter'],
  'Watch apps': ['watchOS', 'Wear OS'],
};

export const stacksOf = (project: Project): Stack[] =>
  ALL_STACKS.filter(stack => STACK_TAGS[stack].some(tag => project.tags.includes(tag)));

export const findProject = (slug: string | undefined): Project | undefined =>
  projects.find(p => p.slug === slug);

// Other projects ranked by shared domains and tags.
export const relatedProjects = (project: Project, count = 3): Project[] =>
  projects
    .filter(p => p.slug !== project.slug)
    .map(p => ({
      p,
      score:
        p.domains.filter(d => project.domains.includes(d)).length * 3 +
        p.tags.filter(t => project.tags.includes(t)).length,
    }))
    .filter(({ score }) => score > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, count)
    .map(({ p }) => p);
