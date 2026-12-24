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
