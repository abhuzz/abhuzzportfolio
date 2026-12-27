export interface SkillCategory {
  category: string;
  skills: string[];
}

export const coreSkills: SkillCategory[] = [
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
  { category: 'AI & Agents', skills: ['Google Agent Development Kit (ADK)', 'AI Agents & Tool Use', 'Edge AI & On-device ML', 'ML Kit Pose Estimation', 'AI in Product Architecture', 'AI-assisted Development', 'ChatGPT for Work'] }
];
