import { Award, Briefcase, Stethoscope, Zap } from 'lucide-react';
import GlassCard from '../components/GlassCard';
import { coreSkills } from '../content/skills';
import { YEARS_OF_EXPERIENCE } from '../content/stats';

const AboutPage = () => (
  <div className="page about-page">
    <GlassCard>
      <h2 className="section-title">Professional Summary</h2>
      <p className="section-text">
        Lead Software Engineer &amp; Mobile App Architect with {YEARS_OF_EXPERIENCE}+ years of engineering experience: 8+ years in iOS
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

export default AboutPage;
