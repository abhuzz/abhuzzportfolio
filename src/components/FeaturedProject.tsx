import { Link } from 'react-router';
import { ArrowRight } from 'lucide-react';
import GlassCard from './GlassCard';
import { projects } from '../content/projects';

// A teaser on the Home page for the project marked `featured` in the project data.
const FeaturedProject = () => {
  const project = projects.find(p => p.featured);
  if (!project) return null;
  const shots = (project.screenshots ?? []).slice(0, 3);
  const points = (project.highlights ?? []).slice(0, 3);

  return (
    <GlassCard className="featured-teaser">
      <div className="featured-teaser-text">
        <span className="featured-kicker">Featured project</span>
        <h2 className="featured-teaser-title">{project.title}</h2>
        <p className="featured-teaser-summary">{project.description}</p>
        {points.length > 0 && (
          <ul className="featured-points">
            {points.map(point => (
              <li key={point.title}>{point.title}</li>
            ))}
          </ul>
        )}
        <Link to={`/projects/${project.slug}`} className="btn btn-primary" viewTransition>
          See the project <ArrowRight size={16} aria-hidden="true" />
        </Link>
      </div>
      {shots.length > 0 && (
        <div className="featured-teaser-shots">
          {shots.map(shot => (
            <img key={shot.src} src={shot.src} alt={shot.alt} width={shot.width} height={shot.height} loading="lazy" decoding="async" />
          ))}
        </div>
      )}
    </GlassCard>
  );
};

export default FeaturedProject;
