export type Domain =
  | 'Fintech'
  | 'Business & Productivity'
  | 'Healthcare'
  | 'Health & Lifestyle'
  | 'Devotional'
  | 'Social & Consumer'
  | 'XR & Computer Vision'
  | 'Agritech';

export type Stack = 'Swift / iOS' | 'Kotlin / Android' | 'Flutter' | 'Watch apps';

export type ProjectStatus = 'Live' | 'Coming soon' | 'Prototype';

export interface Screenshot {
  src: string;
  /** A small copy for rows where the screenshot is shown narrow (Home teasers, featured cards). */
  thumb?: string;
  alt: string;
  width: number;
  height: number;
}

export type HighlightIcon =
  | 'camera'
  | 'ruler'
  | 'cpu'
  | 'checkCircle'
  | 'target'
  | 'layers'
  | 'shield'
  | 'building'
  | 'split'
  | 'palette'
  | 'radio'
  | 'activity'
  | 'plug'
  | 'fingerprint'
  | 'zap'
  | 'package'
  | 'heart'
  | 'calendar'
  | 'mapPin'
  | 'wifiOff'
  | 'pill'
  | 'message'
  | 'clipboard'
  | 'lock';

// A drawing or chart with a caption, shown in a "Results" section on the project page.
export interface Figure {
  src: string;
  alt: string;
  width: number;
  height: number;
  caption: string;
}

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

// A step-by-step journey drawn as numbered cards, such as an onboarding flow.
export interface Flow {
  title: string;
  summary: string;
  steps: string[];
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
  playStore?: string;
  screenshots?: Screenshot[];
  /** Shown first on the Projects page, as a wide card, and as a teaser on Home. */
  featured?: boolean;
  highlights?: Highlight[];
  architecture?: Architecture;
  flow?: Flow;
  figures?: Figure[];
  /** A short honest note shown under the description, for example that a prototype is not a medical device. */
  notice?: string;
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
    status: 'Live',
    featured: true,
    notice: 'PF and ESI figures are estimates worked out from each month\'s earnings. The app does not file anything for you. Screenshots use made-up sample data.',
    description: 'Shramlekha (Majdoor Khata) is the worker accounting app for any business that pays people by the day, month or piece: contractors, factories, shops, farms, transport and home staff. It marks daily attendance (hajri), records advances (upad) and payments, works out every worker\'s balance, and shares PDF wage slips on WhatsApp in English, Hindi or Gujarati. Records are encrypted on the phone and it works offline. Now live on the App Store.',
    features: [
      'Daily attendance in one tap (present, half day, absent), or by voice, with overtime at 1x, 1.5x, 2x or your own rate',
      'Daily wage, monthly salary, piece rate (per metre or piece) and contract pay, with extra machine pay',
      'Advances (upad), payments and deductions, with the balance owed to each worker always up to date',
      'Month-end pay sheet with days, overtime, rate, advances and balance; settle a month in one tap',
      'Wage slips as PDF or on WhatsApp, plus printable muster roll and register of wages',
      'PF and ESI estimate with rates you can change, and files to check and upload yourself',
      'Weekly, monthly, quarterly and yearly summaries with reminders, and Excel export',
      'Import the Excel or CSV report from an attendance machine',
      'Business plan: scan a paper register, worker card or bill with the camera (AI reading you check before saving)',
      'Teams (Business plan): managers and supervisors with different roles per project, approvals before entries count, records end-to-end encrypted before they leave the phone',
      'iPhone and iPad app, home-screen widget and an Apple Watch app (Pro) to mark attendance and give advances from the wrist',
      'English, Hindi and Gujarati; works offline; encrypted database on the phone; no ads and no tracking'
    ],
    tags: ['Flutter', 'Dart', 'Riverpod', 'go_router', 'Drift', 'SQLite (encrypted)', 'Secure Storage', 'Local Auth', 'SwiftUI', 'WidgetKit', 'watchOS', 'WatchConnectivity', 'Supabase', 'End-to-end Encryption', 'RevenueCat', 'StoreKit', 'App Attest', 'PDF', 'Speech Input', 'sherpa-onnx', 'Localization', 'Offline-first'],
    highlight: 'iPhone · iPad · Apple Watch · Live on the App Store',
    link: 'https://abhaykorat.com/ShramlekhaApp/',
    appStore: 'https://apps.apple.com/us/app/shramlekha/id6804784281',
    screenshots: [
      { src: '/ShramlekhaApp/assets/shots/01_home.jpg', thumb: '/projects/shramlekha/thumbs/01_home.jpg', alt: 'All your sites in one list, with workers and money owed (sample data)', width: 600, height: 1303 },
      { src: '/ShramlekhaApp/assets/shots/02_workers.jpg', thumb: '/projects/shramlekha/thumbs/02_workers.jpg', alt: 'Workers list with each person\'s balance (sample data)', width: 600, height: 1303 },
      { src: '/ShramlekhaApp/assets/shots/03_attendance.jpg', thumb: '/projects/shramlekha/thumbs/03_attendance.jpg', alt: 'Today\'s hajri: present, half day or absent in one tap (sample data)', width: 600, height: 1303 },
      { src: '/ShramlekhaApp/assets/shots/04_worker.jpg', thumb: '/projects/shramlekha/thumbs/04_worker.jpg', alt: 'One worker\'s profile with wage type and balance (sample data)', width: 600, height: 1303 },
      { src: '/ShramlekhaApp/assets/shots/06_pay.jpg', thumb: '/projects/shramlekha/thumbs/06_pay.jpg', alt: 'Pay a worker or record an upad (advance) (sample data)', width: 600, height: 1303 },
      { src: '/ShramlekhaApp/assets/shots/08_money.jpg', thumb: '/projects/shramlekha/thumbs/08_money.jpg', alt: 'Money in and out for a job (sample data)', width: 600, height: 1303 },
      { src: '/ShramlekhaApp/assets/shots/09_payroll.jpg', thumb: '/projects/shramlekha/thumbs/09_payroll.jpg', alt: 'Month-end payroll sheet (sample data)', width: 600, height: 1303 },
      { src: '/ShramlekhaApp/assets/shots/10_history.jpg', thumb: '/projects/shramlekha/thumbs/10_history.jpg', alt: 'History of attendance, advances and payments (sample data)', width: 600, height: 1303 },
    ],
    highlights: [
      { icon: 'calendar', title: 'Hajri in seconds', text: 'Mark present, half day or absent in one tap, with overtime at 1x, 1.5x, 2x or your own rate, or say it out loud with voice entry.' },
      { icon: 'package', title: 'Wages worked out for you', text: 'Daily wage, monthly salary, piece rate or contract. Advances and payments come off automatically, and you see who is still to be paid, highest first.' },
      { icon: 'clipboard', title: 'Month-end in one place', text: 'See days not marked, check amounts, record payments, and print the muster roll and register of wages. PF and ESI are estimates you check yourself.' },
      { icon: 'message', title: 'Slips on WhatsApp', text: 'PDF wage slips with the rupee sign and Hindi and Gujarati names drawn correctly, ready to share in a tap.' },
      { icon: 'zap', title: 'Voice entry', text: 'Speak an attendance or payment entry and the app turns it into a draft you confirm. Voice entry is part of the Pro plan.' },
      { icon: 'camera', title: 'Scan registers and cards', text: 'On the Business plan, the camera reads a paper register, a worker\'s attendance card or a bill. You check the result before it is saved.' },
      { icon: 'lock', title: 'Private by design', text: 'An encrypted database on the phone, secure key storage and an app lock. Worker photos, Aadhaar, PF and ESI numbers stay on the phone. No ads, no tracking.' },
      { icon: 'wifiOff', title: 'Works offline', text: 'Everyday use needs no account and no signal. Backups are files you save where you choose. Nothing is uploaded unless you join a Team or use AI.' },
      { icon: 'layers', title: 'Teams with approvals', text: 'Invite managers and supervisors project by project with different roles. Records are end-to-end encrypted before they leave the phone, and entries can need approval.' },
      { icon: 'activity', title: 'Widget and Apple Watch', text: 'A home-screen widget and a SwiftUI Apple Watch app (Pro) for marking attendance, giving an advance or payment and checking balances from the wrist.' },
      { icon: 'plug', title: 'Attendance-machine import', text: 'Bring in the Excel or CSV report from an attendance machine instead of typing it again.' },
      { icon: 'palette', title: 'English, Hindi and Gujarati', text: 'The whole app and the PDFs follow the language you choose, with separate website pages for India, the United States and the United Kingdom.' },
    ],
    flow: {
      title: 'A month with Shramlekha',
      summary: 'From the first hajri of the month to a wage slip in the worker\'s WhatsApp.',
      steps: ['Add workers and choose each wage type: day, month, piece or contract', 'Mark hajri every day, by tap, voice or machine import', 'Record advances (upad) and payments as they happen', 'Month-end: check days not marked, overtime and balances', 'Settle, share the slip on WhatsApp, and print the registers'],
    },
    architecture: {
      title: 'How the app is built',
      summary: 'A Flutter app that keeps its records on the phone first, with native iPhone extensions and an optional encrypted team layer.',
      layers: [
        { label: 'App', note: 'Flutter and Dart, iPhone and iPad', tone: 'blue', items: ['Riverpod state', 'go_router navigation', 'Feature modules: workers, attendance, money, reports, team', 'English, Hindi and Gujarati', 'Reminders and notifications'] },
        { label: 'On the phone', note: 'Offline-first', tone: 'green', items: ['Drift over encrypted SQLite', 'Secure key storage', 'App lock with local authentication', 'Backups as files', 'Upgrade safety checks'] },
        { label: 'Input and documents', tone: 'cyan', items: ['Voice entry parser', 'On-device speech pack (sherpa-onnx)', 'Camera scan of cards', 'CSV and Excel import', 'PDF slips, muster roll and Excel export'] },
        { label: 'Apple extensions', note: 'Native Swift', tone: 'amber', items: ['SwiftUI Apple Watch app', 'WatchConnectivity sync', 'WidgetKit home-screen widget', 'Shared data with the app'] },
        { label: 'Team and billing', note: 'Optional, only when you use them', tone: 'slate', items: ['Supabase with end-to-end encrypted records', 'Hybrid logical clock sync', 'Edge functions for AI, App Attest and Apple notifications', 'RevenueCat and StoreKit plans'] },
        { label: 'Quality', tone: 'slate', items: ['147 test files', 'Unit, widget and integration tests', 'Database migration tests', 'Store screenshots from a demo walkthrough'] },
      ],
    },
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
    link: 'https://abhaykorat.com/LekhaSheet/',
    appStore: 'https://apps.apple.com/us/app/lekha-sheet/id6761659449'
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
      { src: '/projects/xts/watchlist.png', thumb: '/projects/xts/thumbs/watchlist.jpg', alt: 'Watchlist of NIFTY 50 stocks with live prices and changes', width: 246, height: 455 },
      { src: '/projects/xts/market-depth.png', thumb: '/projects/xts/thumbs/market-depth.jpg', alt: 'Market depth: best five buy and sell prices, last traded price and day range', width: 254, height: 451 },
      { src: '/projects/xts/chart.png', thumb: '/projects/xts/thumbs/chart.jpg', alt: 'Interactive candlestick chart with drawing tools', width: 368, height: 418 },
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
    status: 'Live',
    featured: true,
    description: 'Enterprise trading and digital-onboarding platform: a modular-first Flutter architecture where a middleware layer lets third-party services change without touching the user interface, with live trading over multiple socket channels.',
    features: [
      'Enterprise mobile system with a modular-first architecture',
      'User onboarding and trading combined in one app, with dynamic theme and services set up through an effective Firebase configuration',
      'Onboarding built on a middleware layer, so third-party services can change dynamically without affecting the user interface or the onboarding steps',
      'Complete digital onboarding: Aadhaar, PAN, bank and DigiLocker verification, photo identity, DIS details, nominees and signature, ending in a demat account',
      'Multiple socket registrations and subscriptions for favourite watchlist stocks, buy-sell status, holdings, positions and scanners',
      'Futures and options screen for live prices and call-put trading, running on plugins developed in-house as a Flutter SDK that is initialised with one click',
      'UPI, net banking, SIP and SWP workflows',
      'Advanced scanners, suggestion systems and dynamic market insights',
      'Real-time positions, watchlists, order book and holdings',
      'Market socket integrations supporting thousands of ticks per minute'
    ],
    tags: ['Flutter', '.NET', 'MySQL', 'Sockets', 'Firebase', 'CI/CD', 'BLoC', 'Cubit', 'Payment Gateways', 'Modular Architecture', 'Flutter SDK', 'Digital Onboarding'],
    highlight: 'Enterprise · Digital onboarding · Real-time',
    link: 'https://bullforce.co',
    appStore: 'https://apps.apple.com/in/app/bullforce/id6473841422',
    playStore: 'https://play.google.com/store/apps/details?id=com.bullforce.xts&hl=en_IN&pli=1',
    screenshots: [
      { src: '/projects/bullforce/home.jpg', thumb: '/projects/bullforce/thumbs/home.jpg', alt: 'Home dashboard with indices, equity profit, net assets and profit summary', width: 361, height: 830 },
      { src: '/projects/bullforce/stock-detail.jpg', thumb: '/projects/bullforce/thumbs/stock-detail.jpg', alt: 'Stock detail with Buy and Sell, today\'s performance and market depth', width: 400, height: 866 },
      { src: '/projects/bullforce/order-ticket.jpg', thumb: '/projects/bullforce/thumbs/order-ticket.jpg', alt: 'Order ticket with order types, quantity, GTT and swipe to buy', width: 375, height: 850 },
      { src: '/projects/bullforce/sector-performance.jpg', thumb: '/projects/bullforce/thumbs/sector-performance.jpg', alt: 'Sector performance heatmap for NSE and BSE', width: 375, height: 862 },
      { src: '/projects/bullforce/add-funds.jpg', thumb: '/projects/bullforce/thumbs/add-funds.jpg', alt: 'Add funds with net banking, UPI, Google Pay and PhonePe', width: 400, height: 866 },
      { src: '/projects/bullforce/link-bank.jpg', thumb: '/projects/bullforce/thumbs/link-bank.jpg', alt: 'Link bank account with a one-rupee verification', width: 400, height: 866 },
      { src: '/projects/bullforce/photo-identity.jpg', thumb: '/projects/bullforce/thumbs/photo-identity.jpg', alt: 'Onboarding: photo identity check with face match and liveness scores', width: 375, height: 812 },
      { src: '/projects/bullforce/signature.jpg', thumb: '/projects/bullforce/thumbs/signature.jpg', alt: 'Onboarding: signature capture', width: 375, height: 812 },
      { src: '/projects/bullforce/two-factor.jpg', thumb: '/projects/bullforce/thumbs/two-factor.jpg', alt: 'Prompt to enable two-factor authentication', width: 400, height: 866 },
    ],
    highlights: [
      { icon: 'layers', title: 'Modular-first architecture', text: 'An enterprise mobile system designed with a modular-first architecture.' },
      { icon: 'palette', title: 'Dynamic theme and services', text: 'The theme and the services are set up dynamically through an effective Firebase configuration.' },
      { icon: 'split', title: 'Onboarding and trading together', text: 'User onboarding and trading features come together in one app.' },
      { icon: 'plug', title: 'Middleware-driven onboarding', text: 'Onboarding runs on a middleware layer, so third-party services can change dynamically without affecting the user interface or the onboarding steps.' },
      { icon: 'fingerprint', title: 'Complete digital onboarding', text: 'Aadhaar, PAN, bank and DigiLocker verification, photo identity, DIS details, nominees and signature, ending in a demat account.' },
      { icon: 'radio', title: 'Multiple live sockets', text: 'Several socket registrations and subscriptions power favourite watchlist stocks, buy-sell status, holdings, positions and scanners.' },
      { icon: 'package', title: 'In-house Flutter SDK for F&O', text: 'The futures and options screen for live prices and call-put trading runs on plugins developed in-house as a Flutter SDK, provided inside the app and initialised with one click, with real-time updates without delay.' },
      { icon: 'zap', title: 'Funds and payments', text: 'Add funds with net banking, UPI, Google Pay and PhonePe, alongside UPI, net banking, SIP and SWP workflows.' },
    ],
    flow: {
      title: 'Onboarding journey',
      summary: 'Every step runs on the middleware, so the services behind it can change without touching the screens or the steps.',
      steps: ['Aadhaar verification', 'PAN verification', 'Bank verification', 'DigiLocker verification', 'Photo identity verification', 'DIS details', 'Add nominees', 'Signature', 'Demat account created'],
    },
    architecture: {
      title: 'How it fits together',
      summary: 'From the Flutter app down to the middleware and the services behind it, in layers.',
      layers: [
        { label: 'Flutter app', note: 'Modular-first architecture', tone: 'blue', items: ['Dynamic theme', 'Services set up through Firebase config', 'Onboarding and trading in one app'] },
        { label: 'User onboarding', note: 'Runs on the middleware', tone: 'cyan', items: ['Verification steps', 'Photo identity and signature', 'DIS details and nominees', 'Demat account'] },
        { label: 'Trading features', tone: 'green', items: ['Watchlist', 'Buy / Sell', 'Holdings', 'Positions', 'Scanners', 'Add funds'] },
        { label: 'Real-time socket channels', note: 'Multiple registrations and subscriptions', tone: 'amber', items: ['Favourite watchlist stocks', 'Buy-sell status', 'Holdings', 'Positions', 'Scanners'] },
        { label: 'Futures and options', note: 'In-house Flutter SDK', tone: 'amber', items: ['Initialised with one click', 'Live prices', 'Call-put trading', 'Real-time updates'] },
        { label: 'Middleware and services', note: '.NET middleware, MySQL', tone: 'slate', items: ['Third-party services change dynamically', 'User interface unaffected'] },
      ],
    },
  },
  {
    slug: 'surginav-xr',
    title: 'SurgiNav XR',
    domains: ['Healthcare', 'XR & Computer Vision'],
    status: 'Prototype',
    featured: true,
    notice: 'Engineering experiment, not a medical device and not for clinical use. Simulation and volunteer validation only.',
    description: 'Healthcare computer-vision prototype for Android: the phone camera finds 33 body points on the device, reports the angle at eight joints live, and records a timed knee hold next to a goniometer reading so the measurement error can be worked out. It runs fully on the phone, and it sits on a wider navigation stack of native C++ vision, spatial transforms and OpenGL rendering.',
    features: [
      'Live camera pipeline with a 33-point body skeleton and eight joint angles (elbows, shoulders, hips, knees) at about 30 frames per second on a Galaxy M36',
      'Timed capture: five-second countdown, beep, five-second hold, beep; about 150 frames with 10% trimmed from each end, then mean and spread',
      'Goniometer before and after readings, with a 2 degree drift check that asks for a repeat if the pose moved',
      'Capture refuses to start when a field is empty or the chosen leg is not fully visible',
      'CSV rows, a snapshot with the skeleton drawn, and the after reading saved for analysis; nothing leaves the phone',
      'Camera2 pipeline with bounded frame buffers and latest-frame-wins processing, plus SensorManager acquisition and simulators',
      'C++17 engine over JNI/NDK with OpenCV: ArUco marker detection, pose estimation and chessboard camera calibration',
      'OpenGL ES 3.0 visualization, event-driven session and procedure state machines with Room persistence and audit trail',
      'Multi-module Gradle build with convention plugins, Hilt dependency injection, and a diagnostics console with sanitized JSON export',
      '18 JUnit tests for angle maths, trimmed statistics, input parsing, the drift rule and the CSV format, plus GoogleTest and Compose UI tests'
    ],
    tags: ['Kotlin', 'Java', 'C++', 'Jetpack Compose', 'Camera2', 'CameraX', 'Google ML Kit', 'Pose Estimation', 'SensorManager', 'JNI/NDK', 'CMake', 'OpenCV', 'OpenGL ES 3.0', 'Hilt', 'Room', 'Coroutines', 'Clean Architecture', 'GoogleTest'],
    highlight: 'Healthcare · On-device pose estimation · Android',
    screenshots: [
      { src: '/projects/surginav-xr/screen.svg', alt: 'Drawing of the app screen with its seven parts numbered: status line, skeleton overlay, joint angles, session fields, capture, after reading and result line', width: 360, height: 740 },
    ],
    highlights: [
      { icon: 'camera', title: '33 body points, on the phone', text: 'Google ML Kit finds the skeleton on the device from the back camera, with a confidence for every point. No picture leaves the phone.' },
      { icon: 'activity', title: 'Eight joint angles live', text: 'The interior angle at both elbows, shoulders, hips and knees, at about 30 frames per second and 20–37 ms per frame on a Galaxy M36.' },
      { icon: 'ruler', title: 'Checked against a goniometer', text: 'A timed hold records the knee next to a goniometer reading before and after, and flags the take if the pose moved by more than 2 degrees.' },
      { icon: 'shield', title: 'Honest guard rails', text: 'It refuses to capture with missing input or a leg that is not fully visible, and it is labelled as not for clinical use on screen.' },
      { icon: 'cpu', title: 'Native vision engine', text: 'A C++17 engine over JNI/NDK with OpenCV handles marker detection, pose estimation and camera calibration for the wider navigation stack.' },
      { icon: 'layers', title: 'Clean, modular build', text: 'Multi-module Gradle with convention plugins and enforced boundaries, Hilt injection, event-driven state machines and Room persistence.' },
      { icon: 'checkCircle', title: 'Tested', text: '18 unit tests pass, and the simulated flow was verified on both 32-bit and 64-bit Android phones.' },
      { icon: 'target', title: 'Results shared as they are', text: 'Two volunteers so far: knee errors of -2.8° and +0.8° against the goniometer at 90°. Too few to call an accuracy figure.' },
    ],
    flow: {
      title: 'How a measurement happens',
      summary: 'From camera frame to a file, all on the phone. Files are read off over a cable or the local network when the data is analysed.',
      steps: ['Camera: CameraX, about 30 upright frames a second', 'Pose model: ML Kit finds 33 points with confidence', 'Angle maths: interior angle from three points, in 2D', 'Timed hold: about 150 frames, 10% trimmed, mean and spread', 'Files: CSV rows, skeleton snapshot, after reading'],
    },
    architecture: {
      title: 'What is inside the project',
      summary: 'The validation app on top, and the navigation prototype it grew from underneath.',
      layers: [
        { label: 'Validation app', note: 'Android, runs fully on the phone', tone: 'blue', items: ['Live status line', 'Skeleton overlay', 'Joint angles', 'Session fields', 'Capture and after reading', 'Result line'] },
        { label: 'Measurement', tone: 'cyan', items: ['CameraX frames', 'ML Kit pose model', 'Angle maths', 'Timed hold with trimmed mean', '2° drift rule'] },
        { label: 'Navigation prototype', note: 'Simulation only, synthetic data', tone: 'green', items: ['Camera2 pipeline', 'SensorManager and simulators', 'Procedure state machines', 'Room audit trail', 'Diagnostics console'] },
        { label: 'Native engine', note: 'C++17 over JNI/NDK', tone: 'amber', items: ['OpenCV', 'ArUco marker detection', 'Pose estimation', 'Camera calibration', 'OpenGL ES 3.0 view'] },
        { label: 'Build and tests', tone: 'slate', items: ['Multi-module Gradle', 'Convention plugins', 'Hilt', '18 JUnit tests', 'GoogleTest', 'Compose UI tests'] },
      ],
    },
    figures: [
      { src: '/projects/surginav-xr/error-chart.svg', alt: 'Bar chart of six knee measurement errors against a goniometer, in degrees', width: 760, height: 296, caption: 'Knee error against a goniometer (app minus goniometer). Teal: validation build, one take per volunteer (−2.8° and +0.8°). Grey: early spike, straight leg. Amber: early spike with the goniometer left in view, which hides the joint, so those two takes are not an accuracy figure. The shaded bands mark 5° and 10°.' },
    ],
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
    domains: ['Healthcare'],
    status: 'Live',
    featured: true,
    description: 'Cloud-based care-management software for developmental disability (I/DD) providers. The iPhone and iPad app puts point-of-care data entry in staff hands: schedules, time reports, mileage, eMAR, daily chores and incident reports, working offline in the field.',
    features: [
      'Point-of-care data entry and management for developmental disability (I/DD) care providers, on iPhone and iPad',
      'Staff schedule, timesheets and time reports, with multidisciplinary employee scheduling',
      'Mileage and ride tracking with GPS logging and a route map',
      'Individual information, daily chore tracking, incident reports and every other activity and service submission',
      'eMAR with routine, PRN and behavior medication, and an offline mode for submitting the eMAR',
      'Financial control for each individual, plus food, medicine and other care logs',
      'In-app messaging, and push notifications to direct support professionals',
      'Photo documentation, personalized training, and reporting tools with PDF reports',
      'CoreData synchronization with API responses, and secure session management with notifiers',
      'Universal UI for iPhone and iPad',
      'A HIPAA-compliant, cloud-based platform for iOS, Android and web, with EHR management and direct data entry (DDE) charting',
      'The wider platform adds certified Electronic Visit Verification, DODD billing, and employee and payroll management'
    ],
    tags: ['iOS', 'Swift', 'CoreData', 'RxSwift', 'Alamofire', 'MVVM', 'CI/CD', 'Auto-layout', 'Offline-first', 'GPS Logging', 'HIPAA-compliant'],
    highlight: 'Healthcare · I/DD care · Offline-first',
    link: 'https://alleydata.com',
    appStore: 'https://apps.apple.com/us/app/alley-data/id1367464100',
    playStore: 'https://play.google.com/store/apps/details?id=com.datallc.alley',
    screenshots: [
      { src: '/projects/alleydata/schedule.jpg', thumb: '/projects/alleydata/thumbs/schedule.jpg', alt: 'Staff schedule with a month calendar and the day\'s individuals', width: 400, height: 825 },
      { src: '/projects/alleydata/menu.jpg', thumb: '/projects/alleydata/thumbs/menu.jpg', alt: 'Main menu: Schedule, Individuals, Messages, Timesheet, Mileage Log and Signature', width: 400, height: 825 },
      { src: '/projects/alleydata/individual-menu.jpg', thumb: '/projects/alleydata/thumbs/individual-menu.jpg', alt: 'Everything for one individual: eMAR, TAR, incidents, daily chores, behavior support and care forms', width: 400, height: 825 },
      { src: '/projects/alleydata/emar.jpg', thumb: '/projects/alleydata/thumbs/emar.jpg', alt: 'eMAR with routine, PRN and behavior medication tabs', width: 400, height: 825 },
      { src: '/projects/alleydata/homemaker-care.jpg', thumb: '/projects/alleydata/thumbs/homemaker-care.jpg', alt: 'Homemaker personal care tasks, each with a Submit button', width: 400, height: 842 },
      { src: '/projects/alleydata/daily-chores.jpg', thumb: '/projects/alleydata/thumbs/daily-chores.jpg', alt: 'Daily chores with a confirmation code before submitting', width: 400, height: 826 },
      { src: '/projects/alleydata/mileage-route.jpg', thumb: '/projects/alleydata/thumbs/mileage-route.jpg', alt: 'Mileage log route shown on a map', width: 400, height: 825 },
      { src: '/projects/alleydata/incident.jpg', thumb: '/projects/alleydata/thumbs/incident.jpg', alt: 'Incident report, step 1 of 4', width: 400, height: 825 },
    ],
    highlights: [
      { icon: 'heart', title: 'Built for I/DD care providers', text: 'An easy-to-use, affordable way for developmental disability agencies to enter and manage data at the point of care.' },
      { icon: 'wifiOff', title: 'Works offline in the field', text: 'Designed for the field: staff keep working without a connection, including submitting the eMAR, and the data syncs through Core Data and the API.' },
      { icon: 'calendar', title: 'Schedule and time reports', text: 'The staff schedule, timesheets and time reports, with multidisciplinary employee scheduling.' },
      { icon: 'mapPin', title: 'Mileage, rides and GPS', text: 'Mileage and ride tracking with GPS logging, and each route shown on a map.' },
      { icon: 'pill', title: 'eMAR', text: 'Electronic medication records with routine, PRN and behavior medication, available offline.' },
      { icon: 'clipboard', title: 'Every activity and service', text: 'Individual information, daily chores, incident reports and care forms such as sleep, food intake and financial ledger, all submitted from the phone.' },
      { icon: 'message', title: 'Messaging and notifications', text: 'In-app messaging, and push notifications to direct support professionals.' },
      { icon: 'lock', title: 'Secure and HIPAA-compliant', text: 'A HIPAA-compliant platform, secure sessions with notifiers, and a confirmation code step when submitting.' },
    ],
    architecture: {
      title: 'What is inside the app',
      summary: 'The staff menu, everything available for each individual, and the platform behind it.',
      layers: [
        { label: 'Staff menu', note: 'Where a day starts', tone: 'blue', items: ['Schedule', 'Individuals', 'Messages', 'Timesheet', 'Mileage Log', 'Signature'] },
        { label: 'For each individual', note: 'General', tone: 'cyan', items: ['Individual details', 'Mileage Log', 'eMAR', 'TAR', 'Incidents', 'Daily Chores', 'Behavior Support', 'Homemaker Personal Care'] },
        { label: 'For each individual', note: 'Forms', tone: 'green', items: ['Bowel Movement Log', 'Financial Ledger', 'Fire/Tornado Drills', 'Food Intake Log', 'Food Stamps', 'Sleep Log'] },
        { label: 'Built for the field', tone: 'amber', items: ['Works offline', 'eMAR offline submitting', 'GPS logging', 'Photo documentation', 'Push notifications'] },
        { label: 'Cloud platform', note: 'iOS, Android and web', tone: 'slate', items: ['HIPAA-compliant', 'EHR management', 'DDE charting', 'Reporting and PDF reports'] },
      ],
    },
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
  'Healthcare',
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
