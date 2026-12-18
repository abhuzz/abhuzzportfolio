import { Link } from 'react-router';
import GlassCard from '../components/GlassCard';

const NotFoundPage = () => (
  <div className="page home-page">
    <GlassCard className="hero-card">
      <h1 className="hero-title">Lost in space</h1>
      <p className="hero-tagline">This page drifted out of orbit.</p>
      <div className="hero-buttons">
        <Link to="/" className="btn btn-primary" viewTransition>Back to home</Link>
        <Link to="/projects" className="btn btn-secondary" viewTransition>See projects</Link>
      </div>
    </GlassCard>
  </div>
);

export default NotFoundPage;
