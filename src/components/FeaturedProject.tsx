import { Link } from 'react-router';
import { ArrowRight } from 'lucide-react';
import GlassCard from './GlassCard';
import { projects } from '../content/projects';
import type { Project } from '../content/projects';

const Teaser = ({ project }: { project: Project }) => {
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
          See {project.title} <ArrowRight size={16} aria-hidden="true" />
        </Link>
      </div>
      {shots.length > 0 && (
        <div className="featured-teaser-shots">
          {shots.map(shot => (
            <img key={shot.src} src={shot.thumb ?? shot.src} alt={shot.alt} width={shot.width} height={shot.height} loading="lazy" decoding="async" />
          ))}
        </div>
      )}
    </GlassCard>
  );
};

// Teasers on the Home page for every project marked `featured` in the project data.
const FeaturedProject = () => {
  const featured = projects.filter(p => p.featured);
  if (featured.length === 0) return null;
  return (
    <>
      {featured.map(project => (
        <Teaser key={project.slug} project={project} />
      ))}
    </>
  );
};

export default FeaturedProject;
