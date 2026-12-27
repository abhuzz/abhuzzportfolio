import { Link } from 'react-router';
import { Code, Zap, Camera, Briefcase, Award, Users, Rocket, Download } from 'lucide-react';
import GlassCard from '../components/GlassCard';
import Tag from '../components/Tag';
import StatCard from '../components/StatCard';
import FeaturedProject from '../components/FeaturedProject';
import { AiSkillsStrip } from '../components/AiSkills';
import { YEARS_OF_EXPERIENCE } from '../content/stats';

const HomePage = () => (
  <div className="page home-page">
    <GlassCard className="hero-card">
      <div className="profile-container">
        <div className="star-field" />
        <div className="cyber-orbit orbit-1" />
        <div className="cyber-orbit orbit-2" />
        <div className="cyber-orbit orbit-3" />
        <div className="profile-image-wrapper">
          <img src="/spaceprofile-560.webp" alt="Abhay Korat" className="profile-image" width={560} height={560} fetchPriority="high" />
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
        Flutter & Native (iOS/Android) Expert • {YEARS_OF_EXPERIENCE}+ Years Building Scalable Fintech & SaaS Solutions
      </p>

      <div className="hero-buttons">
        <Link to="/projects" className="btn btn-primary" viewTransition>
          View Projects
        </Link>
        <Link to="/contact" className="btn btn-secondary" viewTransition>
          Get In Touch
        </Link>
      </div>

      <div className="hero-tags">
        <Tag icon={Code}>Swift · SwiftUI · Flutter · Kotlin</Tag>
        <Tag icon={Code}>Android · Jetpack Compose · C++/NDK · OpenCV</Tag>
        <Tag icon={Zap}>Clean Architecture · BLoC · Coordinator</Tag>
        <Tag icon={Camera}>CI/CD · Fastlane · GitHub Actions</Tag>
        <Tag icon={Briefcase}>Fintech · Multi-tenant SaaS · White-Label</Tag>
      </div>

      <div className="stats-grid">
        <StatCard icon={Award} number={`${YEARS_OF_EXPERIENCE}+`} label="Years Experience" />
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

    <AiSkillsStrip />

    <FeaturedProject />
  </div>
);

export default HomePage;
