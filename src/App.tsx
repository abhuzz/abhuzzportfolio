import { useState, useEffect } from 'react';
import { MapPin, Phone, MailOpen, Linkedin, Github, ExternalLink as Link, Code, Send, CheckCircle, AlertCircle, Award, Briefcase, Zap, Rocket, Stethoscope, Camera, Download, X, Menu, Users, BookOpen, ChevronLeft, ChevronRight, Calendar, ArrowRight } from 'lucide-react';
import { contributions } from './contributionsData';
import type { ContributionItem } from './contributionsData';

// Custom Cursor Component
const CustomCursor = () => {
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [isHovering, setIsHovering] = useState(false);

  useEffect(() => {
    let animationFrameId: number;
    let currentX = 0;
    let currentY = 0;
    let targetX = 0;
    let targetY = 0;

    const handleMouseMove = (e: MouseEvent) => {
      targetX = e.clientX;
      targetY = e.clientY;
    };

    const animate = () => {
      const ease = 0.15;
      currentX += (targetX - currentX) * ease;
      currentY += (targetY - currentY) * ease;

      setPosition({ x: currentX, y: currentY });
      animationFrameId = requestAnimationFrame(animate);
    };

    const handleMouseOver = (e: any) => {
      if (e.target.closest('a, button, input, textarea')) {
        setIsHovering(true);
      } else {
        setIsHovering(false);
      }
    };

    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('mouseover', handleMouseOver);
    animationFrameId = requestAnimationFrame(animate);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseover', handleMouseOver);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <div
      className="custom-cursor"
      style={{
        left: `${position.x}px`,
        top: `${position.y}px`,
        transform: `translate(-50%, -50%) scale(${isHovering ? 1.5 : 1})`,
      }}
    />
  );
};

// Glass Card Component
const GlassCard = ({ children, className = '', hover = false }: { children: React.ReactNode, className?: string, hover?: boolean }) => (
  <div className={`glass-card ${hover ? 'glass-card-hover' : ''} ${className}`}>
    {children}
  </div>
);

// Tag Component
const Tag = ({ children, icon: Icon }: { children: React.ReactNode, icon?: any }) => (
  <span className="tag">
    {Icon && <Icon size={14} />}
    {children}
  </span>
);

// Stat Component
const StatCard = ({ icon: Icon, number, label }: { icon: any, number: string, label: string }) => (
  <div className="stat-card">
    <Icon className="stat-icon" size={32} />
    <div className="stat-number">{number}</div>
    <div className="stat-label">{label}</div>
  </div>
);

// Navigation
const Navigation = ({ currentPage, setCurrentPage, mobileMenuOpen, setMobileMenuOpen }: { currentPage: string, setCurrentPage: (p: string) => void, mobileMenuOpen: boolean, setMobileMenuOpen: (b: boolean) => void }) => {
  const pages = ['home', 'about', 'experience', 'projects', 'contributions', 'contact'];

  return (
    <nav className="navbar">
      <div className="nav-content">
        <div className="nav-brand" onClick={() => setCurrentPage('home')}>
          <img src="/nav-logo.png" alt="Logo" className="nav-logo" />
          Abhay Korat
        </div>

        <button className="mobile-menu-btn" onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
          {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>

        <div className={`nav-links ${mobileMenuOpen ? 'nav-links-open' : ''}`}>
          {pages.map(page => (
            <a
              key={page}
              onClick={() => {
                setCurrentPage(page);
                setMobileMenuOpen(false);
              }}
              className={currentPage === page ? 'active' : ''}
            >
              {page.charAt(0).toUpperCase() + page.slice(1)}
            </a>
          ))}
        </div>
      </div>
    </nav>
  );
};

// Home Page
const HomePage = ({ setCurrentPage }: { setCurrentPage: (p: string) => void }) => (
  <div className="page home-page">
    <GlassCard className="hero-card">
      <div className="profile-container">
        <div className="star-field" />
        <div className="cyber-orbit orbit-1" />
        <div className="cyber-orbit orbit-2" />
        <div className="cyber-orbit orbit-3" />
        <div className="profile-image-wrapper">
          <img src="/spaceprofile.png" alt="Abhay Korat" className="profile-image" />
          <div className="hologram-overlay" />
        </div>
      </div>

      <h1 className="hero-title">
        Abhay Korat
      </h1>
      <h2 className="hero-subtitle">
        Lead Software Engineer | Mobile App Architect
      </h2>
      <p className="hero-tagline">
        Flutter & Native (iOS/Android) Expert • 12+ Years Building Scalable Fintech & SaaS Solutions
      </p>

      <div className="hero-buttons">
        <button className="btn btn-primary" onClick={() => setCurrentPage('projects')}>
          View Projects
        </button>
        <button className="btn btn-secondary" onClick={() => setCurrentPage('contact')}>
          Get In Touch
        </button>
      </div>

      <div className="hero-tags">
        <Tag icon={Code}>Swift · SwiftUI · Flutter · Kotlin</Tag>
        <Tag icon={Code}>Android · Jetpack Compose · C++/NDK · OpenCV</Tag>
        <Tag icon={Zap}>Clean Architecture · BLoC · Coordinator</Tag>
        <Tag icon={Camera}>CI/CD · Fastlane · GitHub Actions</Tag>
        <Tag icon={Briefcase}>Fintech · Multi-tenant SaaS · White-Label</Tag>
      </div>

      <div className="stats-grid">
        <StatCard icon={Award} number="12+" label="Years Experience" />
        <StatCard icon={Code} number="50+" label="Apps Delivered" />
        <StatCard icon={Users} number="12+" label="Team Members Led" />
        <StatCard icon={Rocket} number="40%" label="Faster Releases" />
      </div>

      <div className="download-section" style={{ marginTop: '3rem', display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap' }}>
        <a href="/Abhay_Korat_Lead_Engineer.pdf" download className="btn btn-primary" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
          <Download size={18} /> Download CV
        </a>
        <a href="/Cover_letter_Mobile_Engineer.pdf" download className="btn-view" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
          <Download size={18} /> Download Cover Letter
        </a>
      </div>
    </GlassCard>
  </div>
);

// About Page
const AboutPage = () => {
  const coreSkills = [
    { category: 'App Architecture', skills: ['Clean Architecture', 'MVVM', 'MVC', 'BLoC', 'Coordinator Pattern', 'Modularization (SPM)', 'Protocol-based DI', 'Deep Linking', 'Reusable Component Libraries', 'White-label Multi-tenant SaaS'] },
    { category: 'Swift & iOS UI', skills: ['Swift', 'Objective-C', 'UIKit', 'SwiftUI', 'Auto Layout', 'Universal iPhone/iPad UI', 'WKWebView & React Screens', 'Native Modules for Flutter', 'Accessibility (VoiceOver, Dynamic Type, WCAG)'] },
    { category: 'Android & Native', skills: ['Kotlin', 'Java', 'Android SDK', 'Jetpack Compose', 'Coroutines & Flow', 'Hilt', 'Room', 'Camera2', 'SensorManager', 'JNI / NDK', 'C++17 & CMake', 'OpenCV', 'OpenGL ES 3.0', 'Multi-module Gradle'] },
    { category: 'Flutter & Dart', skills: ['Flutter', 'Dart', 'async/await, Futures, Streams', 'Widget & App Lifecycle', 'Platform Channels', 'Plugins & Packages', 'Responsive UI from Figma', 'Custom Widgets & Theming'] },
    { category: 'Reactive & State Management', skills: ['Streams & StreamBuilder', 'RxDart', 'BLoC', 'Cubit', 'Riverpod', 'Provider', 'GetX', 'Combine', 'RxSwift'] },
    { category: 'Concurrency', skills: ['Swift Concurrency (async/await, actors)', 'GCD', 'OperationQueue', 'Background Tasks', 'App Lifecycle'] },
    { category: 'Data & Networking', skills: ['REST', 'GraphQL & Subscriptions', 'WebSockets / Socket.IO', 'MQTT', 'URLSession', 'Alamofire', 'Codable', 'Firebase (Auth, Firestore, FCM)', 'API Contracts & Versioning'] },
    { category: 'Offline & Persistence', skills: ['Core Data', 'SQLite (sqflite, Drift)', 'Hive', 'Keychain', 'Offline Sync', 'Conflict Handling', 'Encrypted Local Storage'] },
    { category: 'Quality & Testing', skills: ['XCTest', 'XCUITest', 'Snapshot Testing', 'Flutter Unit & Widget Tests', 'JUnit', 'Compose UI Test', 'GoogleTest', 'Coverage Gates', 'SonarQube', 'Static Analysis & Linting', 'Code Reviews'] },
    { category: 'Performance & Stability', skills: ['Instruments', 'Flutter DevTools', 'Launch-time, Memory & App-size Optimization', 'Firebase Crashlytics', 'Crash-free Targets', 'Production RCA'] },
    { category: 'Security', skills: ['Certificate Pinning', 'Secure Token Refresh', 'Encrypted Storage', 'Secure Sessions', 'OTP Authentication', 'Code Obfuscation'] },
    { category: 'CI/CD & Release', skills: ['GitHub Actions', 'GitLab CI/CD', 'Azure DevOps', 'Fastlane', 'CodeMagic', 'Code Signing & Provisioning', 'CocoaPods', 'SPM', 'App Store Connect & TestFlight', 'Phased Releases', 'Feature Flags', 'Firebase App Distribution'] },
    { category: 'Platform Features', skills: ['APNs & Push Notifications', 'StoreKit IAP & Subscriptions', 'Tap to Pay on iPhone', 'Card Readers & POS', 'PCI DSS', 'Payment Gateways', 'CallKit / VoIP', 'BLE / CoreBluetooth', 'Localisation in 14+ Languages'] },
    { category: 'Leadership', skills: ['ADRs & Design Docs', 'RCA Reports', 'Technical Roadmap', 'Architecture Reviews', 'Critical PR Approval', 'Mentoring 12+ Engineers', 'Agile / Scrum'] },
    { category: 'Also', skills: ['AI-assisted Development'] }
  ];

  return (
    <div className="page about-page">
      <GlassCard>
        <h2 className="section-title">Professional Summary</h2>
        <p className="section-text">
          Lead Software Engineer &amp; Mobile App Architect with 12+ years of engineering experience: 8+ years in iOS
          apps, 4+ years in Android apps, and 7+ years leading and mentoring teams of 12+ engineers. Experienced in
          architecting high-scale fintech and multi-tenant SaaS products, from white-label trading, UPI/SIP flows and
          an SBI insurance platform to Tap to Pay on iPhone. Combines mastery of Swift Concurrency, Flutter, Clean
          Architecture and modularization with enterprise security, real-time performance, and AI-accelerated CI/CD
          pipelines that cut release cycles by 40%.
        </p>
        <p className="section-text" style={{ marginTop: '1rem' }}>
          Hands-on with 7+ years of professional Flutter and Dart: async/await, Futures and Streams, reactive state
          management with BLoC, Cubit, Riverpod, Provider, GetX and RxDart, and real-time data over REST, WebSockets,
          Firebase and GraphQL subscriptions, including live market feeds handling thousands of updates per minute.
          Builds offline-first apps with SQLite (sqflite, Drift) and Hive, with offline sync, background updates and
          conflict handling; turns Figma designs into responsive, pixel-perfect UI, backed by unit and widget tests and
          tuned with Flutter DevTools.
        </p>
        <p className="section-text" style={{ marginTop: '1rem' }}>
          Recent Android work includes SurgiNav XR, a personal engineering prototype in Kotlin and C++: Camera2 and
          sensor pipelines, JNI/NDK with OpenCV, OpenGL ES 3.0 visualization and a multi-module Clean Architecture,
          using simulated data only.
        </p>
      </GlassCard>

      <GlassCard>
        <h2 className="section-title">Core Competencies</h2>
        <ul className="feature-list">
          <li>Architecting enterprise white-label, multi-tenant SaaS and fintech platforms: modularization, layering, Coordinator navigation and dependency injection</li>
          <li>Real-time performance under high-frequency socket traffic: live market feeds and stock updates handling thousands of updates per minute</li>
          <li>Payments and security: UPI/SIP flows, Tap to Pay on iPhone, PCI DSS considerations, certificate pinning, secure token handling and encrypted storage</li>
          <li>Testing strategy and quality gates: XCTest, XCUITest, snapshot, unit and widget tests, coverage, linting and release-readiness checks</li>
          <li>AI-accelerated CI/CD with GitHub Actions, GitLab CI/CD, Azure DevOps and Fastlane, cutting release cycles by 40%</li>
          <li>Optimizing app performance with 25% size reduction and 35% faster startup times, and root-cause analysis of production crashes</li>
          <li>Native Android engineering: Kotlin, Jetpack Compose, Camera2, JNI/NDK, OpenCV, OpenGL ES and multi-module architecture</li>
          <li>Technical leadership: ADRs, design docs, architecture reviews, critical PR approval, and mentoring 12+ engineers through reviews and pairing</li>
        </ul>
      </GlassCard>

      <GlassCard>
        <h2 className="section-title">Technical Skills</h2>
        <div className="skills-section">
          {coreSkills.map((category, idx) => (
            <div key={idx} className="skill-category">
              <h3 className="skill-category-title">{category.category}</h3>
              <div className="skills-grid">
                {category.skills.map(skill => (
                  <div key={skill} className="skill-tag">
                    {skill}
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </GlassCard>

      <GlassCard>
        <h2 className="section-title">Domain Expertise</h2>
        <div className="domain-grid">
          <div className="domain-card">
            <Award size={32} className="domain-icon" />
            <h3>Fintech</h3>
            <p>KYC/AML verification, Payment workflows, Secure authentication, Trading platforms</p>
          </div>
          <div className="domain-card">
            <Briefcase size={32} className="domain-icon" />
            <h3>Enterprise</h3>
            <p>Multi-tenancy, White-label apps, Role-based access, Offline-first architecture</p>
          </div>
          <div className="domain-card">
            <Stethoscope size={32} className="domain-icon" />
            <h3>Healthcare & Insurance</h3>
            <p>Real-time data feeds, Health & Fitness, Routine, inventory, Appointments, notifier streaming, High-volume coredata</p>
          </div>
          <div className="domain-card">
            <Zap size={32} className="domain-icon" />
            <h3>High-Performance</h3>
            <p>Real-time data feeds, Socket integration, Market streaming, High-volume transactions</p>
          </div>
        </div>
      </GlassCard>

      <GlassCard>
        <h2 className="section-title">Education</h2>
        <div className="education-section">
          <div className="education-item">
            <h3>Bachelor of Engineering – Computer Science & Engineering</h3>
            <p className="education-detail">Dr. Subhash University, Junagadh | 2012 – 2014</p>
          </div>
          <div className="education-item">
            <h3>Diploma in Computer Engineering</h3>
            <p className="education-detail">R.N.G. Patel Institute of Technology, Bardoli | 2008 – 2011</p>
          </div>
        </div>
      </GlassCard>
    </div>
  );
};

// Experience Page
const ExperiencePage = () => {
  const experiences = [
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
      ]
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
      ]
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
      ]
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

  return (
    <div className="page experience-page">
      <h1 className="page-title">Professional Experience</h1>

      <div className="timeline">
        {experiences.map((exp, idx) => (
          <GlassCard key={idx} hover className="experience-card">
            <div className="experience-header">
              <div>
                <h3 className="experience-role">{exp.role}</h3>
                <h4 className="experience-company">{exp.company}</h4>
                <div className="experience-meta">
                  <span className="experience-location">
                    <MapPin size={16} />
                    {exp.location}
                  </span>
                  <span className="experience-period">{exp.period}</span>
                </div>
              </div>
            </div>
            <ul className="achievement-list">
              {exp.achievements.map((achievement, i) => (
                <li key={i}>{achievement}</li>
              ))}
            </ul>
          </GlassCard>
        ))}
      </div>
    </div>
  );
};

// Projects Page
const ProjectsPage = () => {
  const projects: {
    title: string;
    description: string;
    features: string[];
    tags: string[];
    highlight?: string;
    link?: string;
    appStore?: string;
  }[] = [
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

  return (
    <div className="page projects-page">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem', flexWrap: 'wrap', gap: '1rem' }}>
        <h1 className="page-title" style={{ marginBottom: 0 }}>Featured Projects</h1>
        <a href="/Portfolio_Abhay_Korat.pdf" download className="btn-view" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
          <Download size={18} /> Download Portfolio
        </a>
      </div>

      <div className="projects-grid">
        {projects.map((project, idx) => (
          <GlassCard key={idx} hover className="project-card">
            <div className="project-header">
              <div className="project-title-row">
                <h3 className="project-title">{project.title}</h3>
              </div>
              {project.link && (
                <a href={project.link} target="_blank" rel="noopener noreferrer" className="btn-view">
                  View <Link size={14} />
                </a>
              )}
              {project.highlight && (
                <span className="project-highlight">
                  <Award size={16} />
                  {project.highlight}
                </span>
              )}
            </div>
            <p className="project-description">{project.description}</p>
            <div className="project-features">
              <h4>Key Features:</h4>
              <ul>
                {project.features.map((feature, i) => (
                  <li key={i}>{feature}</li>
                ))}
              </ul>
            </div>
            {project.appStore && (
              <a href={project.appStore} target="_blank" rel="noopener noreferrer" className="btn-app-store" aria-label={`Download ${project.title} on the App Store`}>
                <svg viewBox="0 0 384 512" width="18" height="18" aria-hidden="true" fill="currentColor">
                  <path d="M318.7 268.7c-.2-36.7 16.4-64.4 50-84.8-18.8-26.9-47.2-41.7-84.7-44.6-35.5-2.8-74.3 20.7-88.5 20.7-15 0-49.4-19.7-76.4-19.7C63.3 141.2 4 184.8 4 273.5q0 39.3 14.4 81.2c12.8 36.7 59 126.7 107.2 125.2 25.2-.6 43-17.9 75.8-17.9 31.8 0 48.3 17.9 76.4 17.9 48.6-.7 90.4-82.5 102.6-119.3-65.2-30.7-61.7-90-61.7-91.9zm-56.6-164.2c27.3-32.4 24.8-61.9 24-72.5-24.1 1.4-52 16.4-67.9 34.9-17.5 19.8-27.8 44.3-25.6 71.9 26.1 2 49.9-11.4 69.5-34.3z" />
                </svg>
                <span>
                  <small>Download on the</small>
                  App Store
                </span>
              </a>
            )}
            <div className="project-tags">
              {project.tags.map(tag => (
                <span key={tag} className="project-tag">{tag}</span>
              ))}
            </div>
          </GlassCard>
        ))}
      </div>
    </div>
  );
};

// Contact Page
const ContactPage = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    mobile: '',
    message: ''
  });
  const [status, setStatus] = useState({ type: '', message: '' });
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setStatus({ type: '', message: '' });

    try {
      const form = e.target as HTMLFormElement;
      const response = await fetch('https://formsubmit.co/koratabhaym@gmail.com', {
        method: 'POST',
        body: new FormData(form),
        headers: {
          'Accept': 'application/json'
        }
      });

      if (response.ok) {
        setStatus({
          type: 'success',
          message: 'Message transmitted successfully! I\'ll reach back through the cosmos soon. 🚀'
        });
        setFormData({ name: '', email: '', mobile: '', message: '' });
      } else {
        throw new Error('Failed to send');
      }
    } catch (error) {
      setStatus({
        type: 'error',
        message: 'Transmission failed. Please use the direct contact links above or try again.'
      });
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  return (
    <div className="page contact-page">
      <div className="contact-particles">
        {[...Array(20)].map((_, i) => (
          <div key={i} className="particle" style={{
            left: `${Math.random() * 100}%`,
            animationDelay: `${Math.random() * 5}s`,
            animationDuration: `${5 + Math.random() * 10}s`
          }} />
        ))}
      </div>
      <div className="contact-container">
        <div className="contact-grid">
          <GlassCard className="contact-content">
            <div className="neural-network">
              <svg viewBox="0 0 400 400" className="neural-svg">
                <defs>
                  <linearGradient id="neuralGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#06b6d4" stopOpacity="0.4" />
                    <stop offset="100%" stopColor="#2563eb" stopOpacity="0.4" />
                  </linearGradient>
                </defs>
                <circle cx="50" cy="50" r="4" fill="#06b6d4" className="neural-node" />
                <circle cx="120" cy="80" r="4" fill="#06b6d4" className="neural-node" />
                <circle cx="200" cy="60" r="4" fill="#06b6d4" className="neural-node" />
                <circle cx="280" cy="90" r="4" fill="#06b6d4" className="neural-node" />
                <circle cx="350" cy="50" r="4" fill="#06b6d4" className="neural-node" />
                <line x1="50" y1="50" x2="120" y2="80" stroke="url(#neuralGradient)" strokeWidth="1" className="neural-line" />
                <line x1="120" y1="80" x2="200" y2="60" stroke="url(#neuralGradient)" strokeWidth="1" className="neural-line" />
                <line x1="200" y1="60" x2="280" y2="90" stroke="url(#neuralGradient)" strokeWidth="1" className="neural-line" />
                <line x1="280" y1="90" x2="350" y2="50" stroke="url(#neuralGradient)" strokeWidth="1" className="neural-line" />
              </svg>
            </div>
            <h2 className="section-title">Get In Touch</h2>

            <div className="contact-info">
              <div className="contact-item">
                <MapPin size={20} />
                <span>Surat, Gujarat, India</span>
              </div>
              <div className="contact-item">
                <Phone size={20} />
                <a href="tel:+919998529350">+91 9998529350</a>
              </div>
              <div className="contact-item">
                <MailOpen size={20} />
                <a href="mailto:koratabhaym@gmail.com">koratabhaym@gmail.com</a>
              </div>
              <div className="contact-item">
                <Linkedin size={20} />
                <a href="https://linkedin.com/in/abhaykorat" target="_blank" rel="noopener noreferrer">
                  linkedin.com/in/abhaykorat
                </a>
              </div>
              <div className="contact-item">
                <Github size={20} />
                <a href="https://github.com/abhuzz" target="_blank" rel="noopener noreferrer">
                  github.com/abhuzz
                </a>
              </div>
            </div>

            <form className="contact-form" onSubmit={handleSubmit}>
              <input type="hidden" name="_subject" value="New Contact from Portfolio" />
              <input type="hidden" name="_captcha" value="false" />
              <input type="hidden" name="_template" value="table" />

              <div className="form-group">
                <label htmlFor="name">Name *</label>
                <div className="holographic-input-wrapper">
                  <input
                    id="name"
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    placeholder="Enter your name"
                    disabled={loading}
                    className="holographic-input"
                  />
                  <div className="scan-line" />
                </div>
              </div>

              <div className="form-group">
                <label htmlFor="email">Email *</label>
                <div className="holographic-input-wrapper">
                  <input
                    id="email"
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    placeholder="your.email@example.com"
                    disabled={loading}
                    className="holographic-input"
                  />
                  <div className="scan-line" />
                </div>
              </div>

              <div className="form-group">
                <label htmlFor="mobile">Mobile</label>
                <div className="holographic-input-wrapper">
                  <input
                    id="mobile"
                    type="tel"
                    name="mobile"
                    value={formData.mobile}
                    onChange={handleChange}
                    placeholder="+91-XXXXXXXXXX"
                    disabled={loading}
                    className="holographic-input"
                  />
                  <div className="scan-line" />
                </div>
              </div>

              <div className="form-group">
                <label htmlFor="message">Message *</label>
                <div className="holographic-input-wrapper">
                  <textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    required
                    rows={5}
                    placeholder="Your message or project inquiry..."
                    disabled={loading}
                    className="holographic-input"
                  />
                  <div className="scan-line" />
                </div>
              </div>

              {status.message && (
                <div className={`status-message ${status.type}`}>
                  {status.type === 'success' ? <CheckCircle size={20} /> : <AlertCircle size={20} />}
                  {status.message}
                </div>
              )}

              <button
                type="submit"
                className="btn btn-primary cosmic-button"
                disabled={loading || !formData.name || !formData.email || !formData.message}
              >
                {loading ? (
                  <>
                    <div className="orbital-spinner">
                      <div className="orbit" />
                      <div className="orbit" />
                      <div className="orbit" />
                    </div>
                    <span>Transmitting...</span>
                  </>
                ) : (
                  <>
                    <Send size={18} />
                    <span>Send Message</span>
                  </>
                )}
                <div className="button-glow" />
              </button>
            </form>
          </GlassCard>
          <div className="contact-visual">
            <div className="astronaut-wrapper">
              <img src="/contact_us.png" alt="Abhay in Space" className="astronaut-image" />
              <div className="visual-glow" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

// Contributions Page
const ITEMS_PER_PAGE = 10;

const ContributionsPage = () => {
  const [currentPage, setCurrentPage] = useState(1);
  const totalPages = Math.ceil(contributions.length / ITEMS_PER_PAGE);
  const startIdx = (currentPage - 1) * ITEMS_PER_PAGE;
  const currentItems = contributions.slice(startIdx, startIdx + ITEMS_PER_PAGE);

  const goToPage = (page: number) => {
    if (page >= 1 && page <= totalPages) {
      setCurrentPage(page);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  return (
    <div className="page contributions-page">
      <div className="contributions-header">
        <div className="contributions-header-content">
          <BookOpen size={40} className="contributions-header-icon" />
          <div>
            <h1 className="page-title" style={{ marginBottom: '0.25rem' }}>Contribute to Learn as Much as You CAN</h1>
            <p className="contributions-subtitle">Curated resources, guides, and insights for continuous learning</p>
          </div>
        </div>
      </div>

      <div className="contributions-list">
        {currentItems.map((item: ContributionItem) => {
          const hasManyLinks = item.redirectionLinks.length > 1;

          const getLinkLabel = (url: string) => {
            try {
              const hostname = new URL(url).hostname.replace('www.', '');
              if (hostname.includes('youtube')) return 'YouTube';
              if (hostname.includes('github')) return 'GitHub';
              const parts = hostname.split('.');
              return parts.length > 1 ? parts.slice(0, -1).join('.') : hostname;
            } catch { return 'Link'; }
          };

          const cardContent = (
            <GlassCard hover className="contribution-card">
              <div className="contribution-image-wrapper">
                <img src={`/${item.imageUrl}`} alt={item.title} className="contribution-image" />
              </div>
              <div className="contribution-content">
                <div className="contribution-meta">
                  <span className="contribution-date">
                    <Calendar size={14} />
                    {item.date}
                  </span>
                </div>
                <h3 className="contribution-title">{item.title}</h3>
                <p className="contribution-card-subtitle">{item.subtitle}</p>
                <p className="contribution-description">{item.description}</p>
                {hasManyLinks ? (
                  <div className="contribution-links">
                    {item.redirectionLinks.map((link, idx) => (
                      <a
                        key={idx}
                        href={link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="contribution-link-btn"
                        onClick={(e) => e.stopPropagation()}
                      >
                        <Link size={14} />
                        {getLinkLabel(link)}
                        <ArrowRight size={14} />
                      </a>
                    ))}
                  </div>
                ) : (
                  <span className="contribution-read-more">
                    Read More <ArrowRight size={16} />
                  </span>
                )}
              </div>
            </GlassCard>
          );

          if (hasManyLinks) {
            return <div key={item.id} className="contribution-card-link">{cardContent}</div>;
          }

          return (
            <a
              key={item.id}
              href={item.redirectionLinks[0]}
              target="_blank"
              rel="noopener noreferrer"
              className="contribution-card-link"
            >
              {cardContent}
            </a>
          );
        })}
      </div>

      {totalPages > 1 && (
        <div className="pagination-controls">
          <button
            className="pagination-btn"
            onClick={() => goToPage(currentPage - 1)}
            disabled={currentPage === 1}
          >
            <ChevronLeft size={20} /> Previous
          </button>
          <span className="pagination-info">Page {currentPage} of {totalPages}</span>
          <button
            className="pagination-btn"
            onClick={() => goToPage(currentPage + 1)}
            disabled={currentPage === totalPages}
          >
            Next <ChevronRight size={20} />
          </button>
        </div>
      )}

      {totalPages <= 1 && contributions.length > 0 && (
        <div className="pagination-controls">
          <span className="pagination-info">Page 1 of 1</span>
        </div>
      )}
    </div>
  );
};

// Main App
const App = () => {
  const [currentPage, setCurrentPage] = useState('home');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [currentPage]);

  const renderPage = () => {
    switch (currentPage) {
      case 'home': return <HomePage setCurrentPage={setCurrentPage} />;
      case 'about': return <AboutPage />;
      case 'experience': return <ExperiencePage />;
      case 'projects': return <ProjectsPage />;
      case 'contributions': return <ContributionsPage />;
      case 'contact': return <ContactPage />;
      default: return <HomePage setCurrentPage={setCurrentPage} />;
    }
  };

  return (
    <div className="app">
      <CustomCursor />
      <div className="animated-bg" />

      <Navigation
        currentPage={currentPage}
        setCurrentPage={setCurrentPage}
        mobileMenuOpen={mobileMenuOpen}
        setMobileMenuOpen={setMobileMenuOpen}
      />

      <main className="main-content">
        {renderPage()}
      </main>

      <footer className="footer">
        <p>© 2026 Abhay Korat. Lead Software Engineer | Mobile App Architect</p>
        <p className="footer-tagline">Building scalable mobile solutions • Flutter • iOS • Android</p>
      </footer>

      <style>{`
        * {
          margin: 0;
          padding: 0;
          box-sizing: border-box;
          cursor: none;
        }

        body {
          font-family: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
          color: #e2e8f0;
          overflow-x: hidden;
        }

        .app {
          min-height: 100vh;
          position: relative;
        }

        .animated-bg {
          position: fixed;
          top: 0;
          left: 0;
          width: 100%;
          height: 100%;
          z-index: -1;
          background: linear-gradient(135deg, #0f172a 0%, #1e293b 25%, #0c4a6e 50%, #312e81 75%, #0f172a 100%);
          background-size: 400% 400%;
          animation: gradientShift 15s ease infinite;
        }

        @keyframes gradientShift {
          0%, 100% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
        }

        .custom-cursor {
          position: fixed;
          width: 20px;
          height: 20px;
          border: 2px solid #2563eb;
          border-radius: 50%;
          pointer-events: none;
          z-index: 9999;
          transition: transform 0.15s ease, border-color 0.2s ease;
          box-shadow: 0 0 15px rgba(37, 99, 235, 0.5);
        }

        .glass-card {
          background: rgba(15, 23, 42, 0.4);
          backdrop-filter: blur(12px);
          border: 1px solid rgba(148, 163, 184, 0.1);
          border-radius: 16px;
          padding: 2rem;
          box-shadow: 0 8px 32px rgba(0, 0, 0, 0.3);
          transition: all 0.3s ease;
        }

        .glass-card-hover:hover {
          transform: translateY(-4px);
          border-color: rgba(37, 99, 235, 0.3);
          box-shadow: 0 12px 40px rgba(37, 99, 235, 0.2);
        }

        .navbar {
          position: fixed;
          top: 0;
          left: 0;
          right: 0;
          z-index: 1000;
          background: rgba(15, 23, 42, 0.8);
          backdrop-filter: blur(12px);
          border-bottom: 1px solid rgba(148, 163, 184, 0.1);
        }

        .nav-content {
          max-width: 1600px;
          width: 90%;
          margin: 0 auto;
          padding: 1rem 2rem;
          display: flex;
          justify-content: space-between;
          align-items: center;
        }

        .nav-brand {
          font-size: 1.5rem;
          font-weight: 700;
          background: linear-gradient(135deg, #2563eb, #06b6d4);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
          display: flex;
          align-items: center;
          gap: 0.75rem;
          cursor: pointer;
        }

        .nav-logo {
          width: 35px;
          height: 35px;
          object-fit: contain;
        }

        .nav-links {
          display: flex;
          gap: 2rem;
        }

        .nav-links a {
          color: #cbd5e1;
          text-decoration: none;
          font-weight: 500;
          transition: all 0.3s ease;
          position: relative;
        }

        .nav-links a:hover,
        .nav-links a.active {
          color: #2563eb;
        }

        .nav-links a::after {
          content: '';
          position: absolute;
          bottom: -4px;
          left: 0;
          width: 0;
          height: 2px;
          background: #2563eb;
          transition: width 0.3s ease;
        }

        .nav-links a:hover::after,
        .nav-links a.active::after {
          width: 100%;
        }

        .mobile-menu-btn {
          display: none;
          background: none;
          border: none;
          color: #e2e8f0;
          font-size: 1.5rem;
        }

        .main-content {
          max-width: 1600px;
          width: 90%;
          margin: 0 auto;
          padding: 6rem 2rem 4rem;
          min-height: calc(100vh - 150px);
        }

        @media (max-width: 768px) {
          .main-content {
            width: 100%;
            padding: 5rem 1rem 3rem;
          }
          
          .glass-card {
            padding: 1.25rem;
            border-radius: 12px;
          }
        }

        .page {
          animation: fadeIn 0.5s ease;
          width: 100%;
        }

        .home-page {
          display: flex;
          align-items: center;
          justify-content: center;
          min-height: calc(100vh - 200px);
          width: 100%;
        }

        @keyframes fadeIn {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        .hero-card {
          text-align: center;
          max-width: 900px;
          width: 100%;
          margin: 0 auto;
          position: relative;
          overflow: visible;
        }

        .profile-container {
          position: relative;
          width: 320px;
          height: 320px;
          margin: 0 auto -1.75rem; /* Negative margin to cover half the title height */
          display: flex;
          justify-content: center;
          align-items: center;
          overflow: visible;
          z-index: 10;
        }

        .star-field {
          position: absolute;
          width: 400px;
          height: 400px;
          background-image: 
            radial-gradient(1px 1px at 25px 35px, #fff, rgba(0,0,0,0)),
            radial-gradient(1px 1px at 50px 80px, #fff, rgba(0,0,0,0)),
            radial-gradient(1.5px 1.5px at 80px 120px, #fff, rgba(0,0,0,0)),
            radial-gradient(2px 2px at 130px 40px, #fff, rgba(0,0,0,0)),
            radial-gradient(1px 1px at 190px 70px, #fff, rgba(0,0,0,0)),
            radial-gradient(1.5px 1.5px at 210px 160px, #fff, rgba(0,0,0,0)),
            radial-gradient(1px 1px at 150px 210px, #fff, rgba(0,0,0,0)),
            radial-gradient(2px 2px at 40px 190px, #fff, rgba(0,0,0,0));
          background-size: 250px 250px;
          animation: flicker 4s ease-in-out infinite;
          opacity: 0.4;
          z-index: 1;
        }

        .cyber-orbit {
          position: absolute;
          border: 1px dashed rgba(6, 182, 212, 0.3);
          border-radius: 50%;
          z-index: 1;
        }

        .orbit-1 {
          width: 280px;
          height: 280px;
          animation: rotateOrbit 12s linear infinite;
        }

        .orbit-2 {
          width: 320px;
          height: 320px;
          animation: rotateOrbit 18s linear infinite reverse;
          border-color: rgba(37, 99, 235, 0.2);
        }

        .orbit-3 {
          width: 380px;
          height: 380px;
          animation: rotateOrbit 25s linear infinite;
          border-width: 2px;
          border-style: dotted;
          opacity: 0.5;
        }

        .profile-image-wrapper {
          position: relative;
          z-index: 2;
          width: 260px;
          height: 260px;
          display: flex;
          justify-content: center;
          align-items: center;
        }

        .profile-image {
          position: relative;
          width: 100%;
          height: 100%;
          object-fit: contain;
          filter: drop-shadow(0 0 20px rgba(6, 182, 212, 0.4));
          animation: float 6s ease-in-out infinite;
        }

        .hologram-overlay {
          position: absolute;
          top: 0;
          left: 0;
          width: 100%;
          height: 100%;
          background: linear-gradient(
            transparent 0%,
            rgba(6, 182, 212, 0.1) 50%,
            transparent 100%
          );
          background-size: 100% 4px;
          pointer-events: none;
          animation: scanline 8s linear infinite;
          opacity: 0.3;
        }

        @keyframes flicker {
          0%, 100% { opacity: 0.4; transform: scale(1); }
          50% { opacity: 0.8; transform: scale(1.05); }
        }

        @keyframes rotateOrbit {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }

        @keyframes scanline {
          0% { background-position: 0 0; }
          100% { background-position: 0 100%; }
        }

        @keyframes float {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-15px); }
        }

        .hero-title {
          font-size: 3.5rem;
          font-weight: 700;
          margin-bottom: 0.5rem;
          background: linear-gradient(135deg, #e2e8f0, #06b6d4);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
        }

        .hero-subtitle {
          font-size: 1.75rem;
          font-weight: 600;
          color: #94a3b8;
          margin-bottom: 1rem;
        }

        .hero-tagline {
          font-size: 1.1rem;
          color: #94a3b8;
          margin-bottom: 2rem;
          line-height: 1.6;
        }

        .hero-buttons {
          display: flex;
          gap: 1rem;
          justify-content: center;
          margin-bottom: 2rem;
        }

        .hero-tags {
          display: flex;
          flex-wrap: wrap;
          gap: 0.75rem;
          justify-content: center;
          margin-bottom: 3rem;
        }

        .tag {
          display: inline-flex;
          align-items: center;
          gap: 0.5rem;
          background: rgba(37, 99, 235, 0.1);
          border: 1px solid rgba(37, 99, 235, 0.3);
          padding: 0.5rem 1rem;
          border-radius: 20px;
          font-size: 0.875rem;
          color: #93c5fd;
        }

        .stats-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(150px, 1fr));
          gap: 1.5rem;
          margin-top: 3rem;
        }

        .stat-card {
          text-align: center;
          padding: 1.5rem;
          background: rgba(37, 99, 235, 0.05);
          border: 1px solid rgba(37, 99, 235, 0.2);
          border-radius: 12px;
          transition: all 0.3s ease;
        }

        .stat-card:hover {
          background: rgba(37, 99, 235, 0.1);
          border-color: rgba(37, 99, 235, 0.4);
          transform: translateY(-4px);
        }

        .stat-icon {
          color: #2563eb;
          margin-bottom: 0.75rem;
        }

        .stat-number {
          font-size: 2rem;
          font-weight: 700;
          color: #e2e8f0;
          margin-bottom: 0.25rem;
        }

        .stat-label {
          font-size: 0.875rem;
          color: #94a3b8;
        }

        .btn {
          padding: 0.75rem 2rem;
          border-radius: 8px;
          font-weight: 600;
          font-size: 1rem;
          border: none;
          display: inline-flex;
          align-items: center;
          gap: 0.5rem;
          transition: all 0.3s ease;
        }

        .btn:hover {
          transform: scale(1.05);
        }

        .btn-primary {
          background: linear-gradient(135deg, #2563eb, #1d4ed8);
          color: white;
          box-shadow: 0 4px 20px rgba(37, 99, 235, 0.4);
        }

        .btn-primary:hover {
          box-shadow: 0 6px 30px rgba(37, 99, 235, 0.6);
        }

        .btn-secondary {
          background: rgba(37, 99, 235, 0.1);
          color: #3b82f6;
          border: 2px solid #2563eb;
        }

        .about-page {
          display: flex;
          flex-direction: column;
          gap: 2rem;
        }

        .section-title {
          font-size: 2rem;
          font-weight: 700;
          margin-bottom: 1rem;
          color: #e2e8f0;
        }

        .section-text {
          font-size: 1.1rem;
          line-height: 1.8;
          color: #cbd5e1;
        }

        .feature-list {
          list-style: none;
          display: flex;
          flex-direction: column;
          gap: 1rem;
        }

        .feature-list li {
          padding-left: 1.5rem;
          position: relative;
          line-height: 1.6;
          color: #cbd5e1;
        }

        .feature-list li::before {
          content: '→';
          position: absolute;
          left: 0;
          color: #2563eb;
          font-weight: bold;
        }

        .skills-section {
          display: flex;
          flex-direction: column;
          gap: 2rem;
        }

        .skill-category-title {
          font-size: 1.25rem;
          font-weight: 600;
          color: #3b82f6;
          margin-bottom: 1rem;
        }

        .skills-grid {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(140px, 1fr));
          gap: 0.75rem;
        }

        .skill-tag {
          background: rgba(37, 99, 235, 0.1);
          border: 1px solid rgba(37, 99, 235, 0.3);
          padding: 0.5rem 0.75rem;
          border-radius: 8px;
          text-align: center;
          color: #93c5fd;
          font-size: 0.875rem;
          font-weight: 500;
          transition: all 0.3s ease;
        }

        .skill-tag:hover {
          background: rgba(37, 99, 235, 0.2);
          border-color: rgba(37, 99, 235, 0.5);
          transform: translateY(-2px);
        }

        .domain-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
          gap: 1.5rem;
        }

        .domain-card {
          padding: 1.5rem;
          background: rgba(34, 197, 94, 0.05);
          border: 1px solid rgba(34, 197, 94, 0.2);
          border-radius: 12px;
          transition: all 0.3s ease;
        }

        .domain-card:hover {
          background: rgba(34, 197, 94, 0.1);
          border-color: rgba(34, 197, 94, 0.4);
          transform: translateY(-4px);
        }

        .domain-icon {
          color: #22c55e;
          margin-bottom: 1rem;
        }

        .domain-card h3 {
          font-size: 1.25rem;
          color: #e2e8f0;
          margin-bottom: 0.5rem;
        }

        .domain-card p {
          color: #94a3b8;
          line-height: 1.6;
        }

        .education-section {
          display: flex;
          flex-direction: column;
          gap: 1.5rem;
        }

        .education-item h3 {
          font-size: 1.1rem;
          color: #e2e8f0;
          margin-bottom: 0.5rem;
        }

        .education-detail {
          color: #94a3b8;
          font-size: 0.95rem;
        }

        .page-title {
          font-size: 2.5rem;
          font-weight: 700;
          margin-bottom: 2rem;
          text-align: center;
        }

        .timeline {
          display: flex;
          flex-direction: column;
          gap: 2rem;
        }

        .experience-card {
          position: relative;
        }

        .experience-header {
          margin-bottom: 1.5rem;
        }

        .experience-role {
          font-size: 1.5rem;
          font-weight: 700;
          color: #e2e8f0;
          margin-bottom: 0.5rem;
        }

        .experience-company {
          font-size: 1.25rem;
          font-weight: 600;
          color: #3b82f6;
          margin-bottom: 0.75rem;
        }

        .experience-meta {
          display: flex;
          gap: 1.5rem;
          flex-wrap: wrap;
          font-size: 0.9rem;
        }

        .experience-location {
          display: flex;
          align-items: center;
          gap: 0.5rem;
          color: #94a3b8;
        }

        .experience-period {
          color: #22c55e;
          font-weight: 500;
        }

        .achievement-list {
          list-style: none;
          display: flex;
          flex-direction: column;
          gap: 0.75rem;
        }

        .achievement-list li {
          padding-left: 1.5rem;
          position: relative;
          line-height: 1.6;
          color: #cbd5e1;
        }

        .achievement-list li::before {
          content: '•';
          position: absolute;
          left: 0;
          color: #2563eb;
          font-weight: bold;
          font-size: 1.5rem;
        }

        .projects-grid {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(380px, 1fr));
          gap: 2rem;
        }

        .project-card {
          display: flex;
          flex-direction: column;
          gap: 1rem;
        }

        .project-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          gap: 1rem;
          margin-bottom: 0.5rem;
          flex-wrap: wrap;
        }

        .project-title-row {
          display: flex;
          align-items: center;
          gap: 0.75rem;
        }

        .btn-view {
          display: inline-flex;
          align-items: center;
          gap: 0.5rem;
          padding: 0.5rem 1rem;
          background: rgba(37, 99, 235, 0.1);
          border: 1px solid rgba(37, 99, 235, 0.3);
          border-radius: 8px;
          color: #60a5fa;
          font-size: 0.875rem;
          font-weight: 600;
          text-decoration: none;
          transition: all 0.3s ease;
        }

        .btn-view:hover {
          background: rgba(37, 99, 235, 0.2);
          border-color: #60a5fa;
          color: #e2e8f0;
          box-shadow: 0 0 15px rgba(96, 165, 250, 0.6);
          transform: translateY(-2px);
        }

        .btn-app-store {
          display: inline-flex;
          align-items: center;
          gap: 0.6rem;
          align-self: flex-start;
          padding: 0.45rem 1rem 0.45rem 0.85rem;
          background: #0b1220;
          border: 1px solid rgba(226, 232, 240, 0.35);
          border-radius: 10px;
          color: #f8fafc;
          font-size: 1rem;
          font-weight: 600;
          line-height: 1.1;
          text-decoration: none;
          transition: all 0.3s ease;
        }

        .btn-app-store small {
          display: block;
          font-size: 0.65rem;
          font-weight: 500;
          color: #cbd5e1;
        }

        .btn-app-store:hover {
          border-color: #60a5fa;
          box-shadow: 0 0 15px rgba(96, 165, 250, 0.5);
          transform: translateY(-2px);
        }

        .project-title {
          font-size: 1.5rem;
          font-weight: 700;
          color: #e2e8f0;
        }

        .project-highlight {
          display: flex;
          align-items: center;
          gap: 0.5rem;
          background: rgba(249, 115, 22, 0.1);
          border: 1px solid rgba(249, 115, 22, 0.3);
          color: #fb923c;
          padding: 0.25rem 0.75rem;
          border-radius: 12px;
          font-size: 0.75rem;
          font-weight: 600;
          white-space: nowrap;
        }

        .project-description {
          color: #cbd5e1;
          line-height: 1.6;
        }

        .project-features {
          flex: 1;
        }

        .project-features h4 {
          font-size: 1rem;
          color: #3b82f6;
          margin-bottom: 0.75rem;
        }

        .project-features ul {
          list-style: none;
          display: flex;
          flex-direction: column;
          gap: 0.5rem;
        }

        .project-features li {
          padding-left: 1.25rem;
          position: relative;
          font-size: 0.9rem;
          color: #94a3b8;
          line-height: 1.5;
        }

        .project-features li::before {
          content: '✓';
          position: absolute;
          left: 0;
          color: #22c55e;
          font-weight: bold;
        }

        .project-tags {
          display: flex;
          flex-wrap: wrap;
          gap: 0.5rem;
          margin-top: auto;
        }

        .project-tag {
          background: rgba(34, 197, 94, 0.1);
          border: 1px solid rgba(34, 197, 94, 0.3);
          color: #86efac;
          padding: 0.25rem 0.75rem;
          border-radius: 12px;
          font-size: 0.75rem;
        }

        .contact-container {
          max-width: 1300px;
          margin: 0 auto;
          overflow: visible;
        }

        .contact-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 2rem;
          align-items: center;
          min-height: 600px;
        }

        .contact-content {
          order: 1; /* Form on the left */
        }

        .contact-visual {
          position: relative;
          background: transparent;
          display: flex;
          justify-content: center;
          align-items: center;
          overflow: visible;
          order: 2; /* Astronaut on the right */
        }

        .astronaut-wrapper {
          position: relative;
          width: 100%;
          display: flex;
          justify-content: center;
          align-items: center;
        }

        .astronaut-image {
          width: 100%;
          max-height: 550px;
          object-fit: contain;
          border-radius: 0;
          box-shadow: none;
          filter: drop-shadow(0 0 30px rgba(6, 182, 212, 0.3));
          animation: float 10s ease-in-out infinite;
          mix-blend-mode: lighten;
          opacity: 0.95;
        }

        .visual-overlay {
          display: none;
        }

        .visual-glow {
          position: absolute;
          width: 120%;
          height: 120%;
          background: radial-gradient(circle, rgba(6, 182, 212, 0.15) 0%, transparent 70%);
          pointer-events: none;
          animation: pulse 6s ease-in-out infinite;
          z-index: -1;
        }

        @media (max-width: 1024px) {
          .contact-grid {
            grid-template-columns: 1fr;
            gap: 2rem;
          }
          .contact-visual {
            order: -1;
            height: 350px;
          }
          .contact-content {
            padding: 1.5rem !important;
          }
        }

        .contact-particles {
          position: absolute;
          top: 0;
          left: 0;
          width: 100%;
          height: 100%;
          overflow: hidden;
          pointer-events: none;
          opacity: 0.6;
          z-index: 0;
        }

        .particle {
          position: absolute;
          width: 3px;
          height: 3px;
          background: linear-gradient(135deg, #06b6d4, #2563eb);
          border-radius: 50%;
          box-shadow: 0 0 10px rgba(6, 182, 212, 0.8), 0 0 20px rgba(37, 99, 235, 0.4);
          animation: floatParticle 10s linear infinite;
        }

        @keyframes floatParticle {
          0% {
            transform: translateY(100vh) rotate(0deg);
            opacity: 0;
          }
          10% {
            opacity: 1;
          }
          90% {
            opacity: 1;
          }
          100% {
            transform: translateY(-100px) rotate(360deg);
            opacity: 0;
          }
        }

        .neural-network {
          position: absolute;
          top: -10px;
          right: -10px;
          width: 150px;
          height: 150px;
          opacity: 0.2;
          pointer-events: none;
        }

        @media (max-width: 768px) {
          .neural-network {
            width: 100px;
            height: 100px;
            opacity: 0.15;
          }
        }

        .neural-svg {
          width: 100%;
          height: 100%;
        }

        .neural-node {
          animation: pulse 2s ease-in-out infinite;
        }

        .neural-line {
          stroke-dasharray: 200;
          stroke-dashoffset: 200;
          animation: drawLine 4s ease-in-out infinite;
        }

        @keyframes drawLine {
          0%, 100% { stroke-dashoffset: 200; opacity: 0.4; }
          50% { stroke-dashoffset: 0; opacity: 1; }
        }

        .holographic-input-wrapper {
          position: relative;
        }

        .holographic-input {
          background: rgba(15, 23, 42, 0.6) !important;
          border: 2px solid rgba(148, 163, 184, 0.2) !important;
          border-radius: 8px !important;
          padding: 0.75rem 1rem !important;
          color: #e2e8f0 !important;
          font-size: 1rem !important;
          transition: all 0.3s ease !important;
          position: relative;
          z-index: 1;
          
          width: 100%;
          max-width: 320px;
          
          @media (min-width: 768px) {
            width: 100%;
            max-width: 500px;
          }

          @media (min-width: 1024px) {
            width: 100%;
            max-width: 600px;
          }
        }

        .holographic-input:focus {
          outline: none !important;
          border-color: #06b6d4 !important;
          box-shadow: 0 0 0 3px rgba(6, 182, 212, 0.1), 
                      0 0 20px rgba(6, 182, 212, 0.3) !important;
          background: rgba(15, 23, 42, 0.8) !important;
        }

        .holographic-input::placeholder {
          color: rgba(148, 163, 184, 0.5);
          animation: pulsePlaceholder 3s ease-in-out infinite;
        }

        @keyframes pulsePlaceholder {
          0%, 100% { opacity: 0.5; }
          50% { opacity: 0.8; }
        }

        .scan-line {
          position: absolute;
          top: 0;
          left: 0;
          width: 100%;
          height: 2px;
          background: linear-gradient(90deg, 
            transparent, 
            rgba(6, 182, 212, 0.8), 
            transparent);
          opacity: 0;
          transition: opacity 0.3s ease;
          pointer-events: none;
        }

        .holographic-input:focus + .scan-line {
          opacity: 1;
          animation: scanLine 2s linear infinite;
        }

        @keyframes scanLine {
          0% { transform: translateY(0); }
          100% { transform: translateY(calc(100% + 60px)); }
        }

        .cosmic-button {
          position: relative;
          overflow: hidden;
          padding: 0.875rem 2.5rem !important;
          font-weight: 600 !important;
          transition: all 0.3s ease !important;
        }

        .cosmic-button:hover:not(:disabled) {
          transform: scale(1.05) !important;
          box-shadow: 0 6px 30px rgba(6, 182, 212, 0.6),
                      0 0 40px rgba(37, 99, 235, 0.4) !important;
        }

        .cosmic-button:active:not(:disabled) {
          transform: scale(0.98) !important;
        }

        .button-glow {
          position: absolute;
          top: 50%;
          left: 50%;
          width: 100px;
          height: 100px;
          background: radial-gradient(circle, 
            rgba(6, 182, 212, 0.4) 0%, 
            transparent 70%);
          transform: translate(-50%, -50%);
          pointer-events: none;
          animation: buttonPulse 2s ease-in-out infinite;
        }

        @keyframes buttonPulse {
          0%, 100% { opacity: 0.5; transform: translate(-50%, -50%) scale(1); }
          50% { opacity: 1; transform: translate(-50%, -50%) scale(1.2); }
        }

        .orbital-spinner {
          position: relative;
          width: 24px;
          height: 24px;
          margin-right: 0.5rem;
        }

        .orbit {
          position: absolute;
          border: 2px solid transparent;
          border-top-color: #06b6d4;
          border-radius: 50%;
          animation: spin 1.5s linear infinite;
        }

        .orbit:nth-child(1) {
          width: 24px;
          height: 24px;
          top: 0;
          left: 0;
        }

        .orbit:nth-child(2) {
          width: 18px;
          height: 18px;
          top: 3px;
          left: 3px;
          border-top-color: #2563eb;
          animation-duration: 1s;
          animation-direction: reverse;
        }

        .orbit:nth-child(3) {
          width: 12px;
          height: 12px;
          top: 6px;
          left: 6px;
          border-top-color: #06b6d4;
          animation-duration: 0.75s;
        }

        @keyframes spin {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }

        .contact-info {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
          gap: 1.25rem;
          margin-bottom: 2.5rem;
        }

        .contact-item {
          display: flex;
          align-items: center;
          gap: 0.75rem;
          color: #94a3b8;
        }

        .contact-item a {
          color: #3b82f6;
          text-decoration: none;
          transition: color 0.3s ease;
        }

        .contact-item a:hover {
          color: #2563eb;
        }

        .contact-form {
          display: flex;
          flex-direction: column;
          gap: 1.5rem;
        }

        .form-group {
          display: flex;
          flex-direction: column;
          gap: 0.5rem;
        }

        .form-group label {
          font-weight: 600;
          color: #cbd5e1;
        }

        .form-group input,
        .form-group textarea {
          background: rgba(15, 23, 42, 0.5);
          border: 1px solid rgba(148, 163, 184, 0.2);
          border-radius: 8px;
          padding: 0.75rem 1rem;
          color: #e2e8f0;
          font-size: 1rem;
          transition: all 0.3s ease;
        }

        .form-group input:focus,
        .form-group textarea:focus {
          outline: none;
          border-color: #2563eb;
          box-shadow: 0 0 0 3px rgba(37, 99, 235, 0.1);
        }

        .status-message {
          display: flex;
          align-items: center;
          gap: 0.5rem;
          padding: 1rem;
          border-radius: 8px;
          font-weight: 500;
        }

        .status-message.success {
          background: rgba(34, 197, 94, 0.1);
          border: 1px solid rgba(34, 197, 94, 0.3);
          color: #86efac;
        }

        .status-message.error {
          background: rgba(239, 68, 68, 0.1);
          border: 1px solid rgba(239, 68, 68, 0.3);
          color: #fca5a5;
        }

        .footer {
          text-align: center;
          padding: 2rem;
          color: #64748b;
          border-top: 1px solid rgba(148, 163, 184, 0.1);
        }

        .footer-tagline {
          margin-top: 0.5rem;
          font-size: 0.875rem;
          color: #475569;
        }

        /* ========== Contributions Page Styles ========== */
        .contributions-page {
          max-width: 900px;
          margin: 0 auto;
        }

        .contributions-header {
          margin-bottom: 2.5rem;
        }

        .contributions-header-content {
          display: flex;
          align-items: center;
          gap: 1.25rem;
        }

        .contributions-header-icon {
          color: #06b6d4;
          flex-shrink: 0;
        }

        .contributions-subtitle {
          color: #94a3b8;
          font-size: 1rem;
          margin-top: 0.25rem;
        }

        .contributions-list {
          display: flex;
          flex-direction: column;
          gap: 1.5rem;
        }

        .contribution-card-link {
          text-decoration: none;
          color: inherit;
          display: block;
        }

        .contribution-card {
          display: flex;
          flex-direction: row;
          overflow: hidden;
          transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
        }

        .contribution-card:hover {
          transform: translateY(-4px);
          box-shadow: 0 20px 40px rgba(6, 182, 212, 0.15);
          border-color: rgba(6, 182, 212, 0.4);
        }

        .contribution-image-wrapper {
          width: 220px;
          min-width: 220px;
          max-width: 220px;
          display: flex;
          align-items: center;
          justify-content: center;
          background: linear-gradient(135deg, rgba(6, 182, 212, 0.08), rgba(37, 99, 235, 0.08));
          padding: 1.5rem;
          flex-shrink: 0;
        }

        .contribution-image {
          width: 100%;
          max-width: 140px;
          height: auto;
          object-fit: contain;
          border-radius: 16px;
          filter: drop-shadow(0 4px 12px rgba(0, 0, 0, 0.3));
          transition: transform 0.3s ease;
        }

        .contribution-card:hover .contribution-image {
          transform: scale(1.08);
        }

        .contribution-content {
          flex: 1;
          padding: 1.5rem 1.75rem;
          display: flex;
          flex-direction: column;
          gap: 0.5rem;
        }

        .contribution-meta {
          display: flex;
          align-items: center;
          gap: 0.75rem;
        }

        .contribution-date {
          display: flex;
          align-items: center;
          gap: 0.4rem;
          color: #06b6d4;
          font-size: 0.85rem;
          font-weight: 500;
        }

        .contribution-title {
          font-size: 1.35rem;
          font-weight: 700;
          background: linear-gradient(135deg, #e2e8f0, #06b6d4);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
          margin: 0;
        }

        .contribution-card-subtitle {
          font-size: 0.95rem;
          color: #94a3b8;
          font-weight: 500;
          margin: 0;
        }

        .contribution-description {
          font-size: 0.9rem;
          color: #cbd5e1;
          line-height: 1.6;
          margin: 0.25rem 0 0;
          display: -webkit-box;
          -webkit-line-clamp: 3;
          -webkit-box-orient: vertical;
          overflow: hidden;
        }

        .contribution-read-more {
          display: inline-flex;
          align-items: center;
          gap: 0.4rem;
          color: #06b6d4;
          font-size: 0.9rem;
          font-weight: 600;
          margin-top: auto;
          padding-top: 0.5rem;
          transition: gap 0.3s ease, color 0.3s ease;
        }

        .contribution-card:hover .contribution-read-more {
          gap: 0.75rem;
          color: #22d3ee;
        }

        /* Multi-link buttons */
        .contribution-links {
          display: flex;
          flex-wrap: wrap;
          gap: 0.6rem;
          margin-top: auto;
          padding-top: 0.75rem;
        }

        .contribution-link-btn {
          display: inline-flex;
          align-items: center;
          gap: 0.4rem;
          padding: 0.45rem 1rem;
          border-radius: 10px;
          border: 1px solid rgba(6, 182, 212, 0.3);
          background: rgba(6, 182, 212, 0.08);
          color: #06b6d4;
          font-size: 0.82rem;
          font-weight: 600;
          text-decoration: none;
          transition: all 0.3s ease;
          white-space: nowrap;
        }

        .contribution-link-btn:hover {
          background: rgba(6, 182, 212, 0.2);
          border-color: rgba(6, 182, 212, 0.5);
          box-shadow: 0 4px 15px rgba(6, 182, 212, 0.15);
          color: #22d3ee;
          transform: translateY(-1px);
        }

        /* Pagination */
        .pagination-controls {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 1.5rem;
          margin-top: 2.5rem;
          padding: 1rem;
        }

        .pagination-btn {
          display: flex;
          align-items: center;
          gap: 0.4rem;
          padding: 0.6rem 1.25rem;
          border-radius: 12px;
          border: 1px solid rgba(6, 182, 212, 0.3);
          background: rgba(6, 182, 212, 0.08);
          color: #06b6d4;
          font-size: 0.9rem;
          font-weight: 600;
          cursor: pointer;
          transition: all 0.3s ease;
        }

        .pagination-btn:hover:not(:disabled) {
          background: rgba(6, 182, 212, 0.2);
          border-color: rgba(6, 182, 212, 0.5);
          box-shadow: 0 4px 15px rgba(6, 182, 212, 0.15);
        }

        .pagination-btn:disabled {
          opacity: 0.35;
          cursor: not-allowed;
        }

        .pagination-info {
          color: #94a3b8;
          font-size: 0.9rem;
          font-weight: 500;
        }

        @media (max-width: 768px) {
          .custom-cursor {
            display: none;
          }

          * {
            cursor: auto !important;
          }

          .mobile-menu-btn {
            display: block;
          }

          .nav-content {
            width: 100%;
            padding: 1rem;
          }

          .nav-links {
            position: absolute;
            top: 100%;
            left: 0;
            right: 0;
            flex-direction: column;
            background: rgba(15, 23, 42, 0.95);
            backdrop-filter: blur(12px);
            padding: 1rem 2rem;
            gap: 1rem;
            transform: translateY(-100%);
            opacity: 0;
            pointer-events: none;
            transition: all 0.3s ease;
          }

          .nav-links-open {
            transform: translateY(0);
            opacity: 1;
            pointer-events: all;
          }

          .hero-title {
            font-size: 2rem;
          }

          .hero-subtitle {
            font-size: 1.15rem;
          }

          .hero-tagline {
            font-size: 1rem;
          }

          .profile-container {
            width: 260px;
            height: 260px;
          }

          .profile-image-wrapper {
            width: 200px;
            height: 200px;
          }

          .orbit-1 { width: 220px; height: 220px; }
          .orbit-2 { width: 260px; height: 260px; }
          .orbit-3 { width: 300px; height: 300px; }

          .hero-buttons {
            flex-direction: column;
            width: 100%;
          }

          .hero-buttons .btn {
            width: 100%;
            justify-content: center;
          }

          .stats-grid {
            grid-template-columns: repeat(2, 1fr);
            gap: 1rem;
          }

          .stat-card {
            padding: 1rem;
          }

          .stat-number {
            font-size: 1.5rem;
          }

          .projects-grid {
            grid-template-columns: 1fr;
          }

          .skills-grid {
            grid-template-columns: repeat(auto-fill, minmax(110px, 1fr));
          }

          .domain-grid {
            grid-template-columns: 1fr;
          }

          .section-title {
            font-size: 1.5rem;
          }

          .experience-role {
            font-size: 1.25rem;
          }

          .experience-company {
            font-size: 1.1rem;
          }

          .contribution-card {
            flex-direction: column !important;
          }

          .contribution-image-wrapper {
            width: 100% !important;
            min-width: unset !important;
            max-width: unset !important;
            height: 200px !important;
          }

          .contribution-content {
            padding: 1.25rem !important;
          }

          .pagination-controls {
            flex-direction: row;
            gap: 0.75rem;
          }
        }
      `}</style>
    </div>
  );
};

export default App;
