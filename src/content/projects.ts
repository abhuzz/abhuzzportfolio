export interface Project {
  title: string;
  description: string;
  features: string[];
  tags: string[];
  highlight?: string;
  link?: string;
  appStore?: string;
}

export const projects: Project[] = [
  {
    title: 'Sundarkand',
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
    title: 'SurgiNav XR',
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
    title: 'LekhaSheet',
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
    title: 'XTSApp',
    description: 'Enterprise trading platform with dynamic theming, white-label branding, and real-time market feeds via multiple socket channels.',
    features: [
      'Buy/Sell engine with portfolio management and watchlist',
      'Real-time order updates with streaming mechanisms',
      'Encrypted local storage + secure session management',
      'Advanced charting and holdings/positions tracking'
    ],
    tags: ['Flutter', '.NET', 'MySQL', 'Sockets', 'Firebase', 'Clean Architecture', 'BLoC'],
    link: 'https://symphonyfintech.com/xts/'
  },
  {
    title: 'BullForce',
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
    title: 'Spark - IRISH',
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
    title: 'AlleyData',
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
    title: 'Knackit',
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
    title: 'Agrimedia',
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
    title: 'Legacy Vault',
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
    title: 'Benefact4',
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
    title: 'Baby led weaning guide recipes',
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
