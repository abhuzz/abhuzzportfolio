export interface Experience {
  company: string;
  location: string;
  role: string;
  period: string;
  achievements: string[];
  /** AI skills that apply to this role, shown as chips. */
  aiSkills?: string[];
}

export const experiences: Experience[] = [
  {
    company: 'ProlanceIT LLP',
    location: 'Surat, Gujarat',
    role: 'Supportive Project Manager / Project Architecture',
    period: 'Jan 2026 – Present',
    achievements: [
      'Own the mobile architecture of an enterprise white-label, multi-tenant SaaS ERP platform for multiple diamond brands: modularization, layering, Coordinator-pattern navigation, dependency injection and modules shared across apps',
      'Develop and maintain the Flutter apps for Android and iOS, with shared modules, authentication and environment configuration',
      'Implemented real-time stock updates with WebSockets, Streams and reactive state management, and led performance work under high-frequency socket traffic with middleware, QA, DevOps and product teams',
      'Write design docs and architecture decision records (ADRs); review and approve significant designs and critical PRs',
      'Defined the testing strategy (XCTest unit tests, XCUITest UI tests, snapshot tests, Flutter unit and widget tests) with coverage, linting, code review and release-readiness gates',
      'Designed API contracts with middleware teams covering REST, pagination, error handling, offline sync and versioning',
      'Built CI/CD with GitHub Actions, GitLab CI/CD Runners and script-based runs; mentor 12+ engineers through reviews, pairing and architecture discussions'
    ],
    aiSkills: ['Integrating AI into product architecture', 'Agent design with Google ADK', 'Edge AI trade-offs']
  },
  {
    company: 'Finoux Solutions Private Limited',
    location: 'Mumbai, Maharashtra',
    role: 'Lead Software Engineer',
    period: 'Jul 2024 – Dec 2025',
    achievements: [
      'Architecting next-gen Fintech & Enterprise mobile platforms supporting high-volume user onboarding, KYC/AML verification, and payment processing',
      'Designed white-label Flutter architecture enabling single codebase deployment across multiple brands and environments',
      'Established modular architecture and CI/CD pipelines using GitHub Actions + CodeMagic, reducing release cycles by 40%',
      'Mentoring team of 12+ engineers, conducting code reviews, and driving sprint planning'
    ],
    aiSkills: ['AI agents with Google ADK', 'AI-accelerated CI/CD', 'ChatGPT for engineering work']
  },
  {
    company: 'Sunflower Lab',
    location: 'Vadodara, Gujarat',
    role: 'Lead Mobile Engineer',
    period: 'Jun 2022 – May 2024',
    achievements: [
      'Led development of large-scale Flutter applications using BLoC, Flavors, and clean architecture patterns',
      'Developed large-scale Flutter and native applications using modern architecture principles',
      'Reduced app size by 25% and improved startup time by 35% through performance optimization',
      'Implemented automated CI/CD pipelines with Fastlane and Firebase App Distribution',
      'Mentored junior developers and conducted architecture reviews'
    ],
    aiSkills: ['Edge AI on mobile', 'AI-assisted development', 'On-device models in app architecture']
  },
  {
    company: 'Knackit',
    location: 'Bengaluru, Karnataka',
    role: 'Founding Engineer – Native & Cross-platform Expert',
    period: 'Sep 2020 – May 2022',
    achievements: [
      'Built core product from scratch using Flutter and native iOS/Android modules as founding member',
      'Developed native platform modules using method channels in Swift and Kotlin',
      'Established reusable component library and architecture patterns adopted company-wide',
      'Collaborated with founders to define technical roadmap and prioritize features',
      'Reduced app size by 50+ MB by replacing FFmpeg with native background method channels'
    ]
  },
  {
    company: 'CoderKube Technologies',
    location: 'Surat, Gujarat',
    role: 'Team Lead',
    period: 'Apr 2019 – Aug 2020',
    achievements: [
      'Led end-to-end delivery of multiple client projects with task allocation and quality management',
      'Drove adoption of cross-platform Flutter strategy, reducing duplicate code by 60%',
      'Managed project timelines and coordinated with stakeholders'
    ]
  },
  {
    company: 'BlueBell Apps',
    location: 'Copenhagen, Denmark',
    role: 'Mobile Application Developer',
    period: 'Feb 2017 – Mar 2019',
    achievements: [
      'Contract-based iOS development with continuous integration and delivery',
      'Integrated Bank Verification, dynamic forms UI, multipart data handling',
      'Implemented In-App Purchases, AdMob, and social media authentication'
    ]
  },
  {
    company: 'IBL Infotech',
    location: 'Surat, Gujarat',
    role: 'Senior iOS Developer',
    period: 'Apr 2014 – Jan 2017',
    achievements: [
      'Delivered 15+ production iOS apps using Swift and Objective-C',
      'Integrated VOIP (CallKit), video streaming, and push notifications',
      'Implemented In-App Purchases, AdMob, and Facebook Graph Auth'
    ]
  }
];
