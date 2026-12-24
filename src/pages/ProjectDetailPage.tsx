import { Link, useParams } from 'react-router';
import { ArrowLeft, ArrowRight, Award, ExternalLink } from 'lucide-react';
import GlassCard from '../components/GlassCard';
import AppStoreBadge from '../components/AppStoreBadge';
import PlayStoreBadge from '../components/PlayStoreBadge';
import FlowSteps from '../components/FlowSteps';
import ProjectStatusBadge from '../components/ProjectStatusBadge';
import ProjectHighlights from '../components/ProjectHighlights';
import ArchitectureDiagram from '../components/ArchitectureDiagram';
import NotFoundPage from './NotFoundPage';
import { findProject, projects, relatedProjects, stacksOf } from '../content/projects';
import { toSlug } from '../hooks/useFilterParam';

const ProjectDetailPage = () => {
  const { slug } = useParams();
  const project = findProject(slug);
  if (!project) return <NotFoundPage />;

  const index = projects.indexOf(project);
  const previous = projects[(index - 1 + projects.length) % projects.length];
  const next = projects[(index + 1) % projects.length];
  const related = relatedProjects(project);

  return (
    <article className="page project-detail-page">
      <Link to="/projects" className="back-link" viewTransition>
        <ArrowLeft size={18} /> All projects
      </Link>

      <GlassCard className="project-detail-hero">
        <div className="project-detail-badges">
          {project.status && <ProjectStatusBadge status={project.status} />}
          {project.highlight && (
            <span className="project-highlight">
              <Award size={16} />
              {project.highlight}
            </span>
          )}
        </div>
        <h1 className="page-title project-detail-title">{project.title}</h1>
        <p className="section-text">{project.description}</p>
        {project.notice && <p className="project-notice" role="note">{project.notice}</p>}

        <div className="project-detail-meta">
          {stacksOf(project).map(stack => (
            <Link key={stack} to={`/projects?stack=${toSlug(stack)}`} className="meta-chip" viewTransition>{stack}</Link>
          ))}
          {project.domains.map(domain => (
            <Link key={domain} to={`/projects?domain=${toSlug(domain)}`} className="meta-chip meta-chip-domain" viewTransition>{domain}</Link>
          ))}
        </div>

        {(project.link || project.appStore || project.playStore) && (
          <div className="project-detail-actions">
            {project.link && (
              <a href={project.link} target="_blank" rel="noopener noreferrer" className="btn btn-primary">
                Visit <ExternalLink size={16} />
              </a>
            )}
            {project.appStore && <AppStoreBadge href={project.appStore} appName={project.title} />}
            {project.playStore && <PlayStoreBadge href={project.playStore} appName={project.title} />}
          </div>
        )}
      </GlassCard>

      {project.screenshots && project.screenshots.length > 0 && (
        <GlassCard className="project-detail-section">
          <h2 className="section-title">Screens</h2>
          <div className="screenshot-strip" tabIndex={0} aria-label={`${project.title} screenshots, scroll sideways`}>
            {project.screenshots.map(shot => (
              <figure key={shot.src} className="screenshot" style={{ flexBasis: `${Math.min(shot.width, shot.height > shot.width ? 200 : 300)}px` }}>
                <img src={shot.src} alt={shot.alt} width={shot.width} height={shot.height} loading="lazy" decoding="async" />
                <figcaption>{shot.alt}</figcaption>
              </figure>
            ))}
          </div>
        </GlassCard>
      )}

      {project.highlights && project.highlights.length > 0 && (
        <section className="project-detail-section" aria-labelledby="highlights-title">
          <h2 id="highlights-title" className="section-title">Highlights</h2>
          <ProjectHighlights highlights={project.highlights} />
        </section>
      )}

      {project.figures && project.figures.length > 0 && (
        <GlassCard className="project-detail-section">
          <h2 className="section-title">Results</h2>
          {project.figures.map(figure => (
            <figure key={figure.src} className="project-figure">
              <img src={figure.src} alt={figure.alt} width={figure.width} height={figure.height} loading="lazy" decoding="async" />
              <figcaption>{figure.caption}</figcaption>
            </figure>
          ))}
        </GlassCard>
      )}

      {project.flow && (
        <GlassCard className="project-detail-section">
          <h2 className="section-title">{project.flow.title}</h2>
          <FlowSteps flow={project.flow} />
        </GlassCard>
      )}

      {project.architecture && (
        <GlassCard className="project-detail-section">
          <h2 className="section-title">{project.architecture.title}</h2>
          <ArchitectureDiagram architecture={project.architecture} />
        </GlassCard>
      )}

      <div className="project-detail-columns">
        <GlassCard className="project-detail-section">
          <h2 className="section-title">Key Features</h2>
          <ul className="feature-list">
            {project.features.map((feature, i) => (
              <li key={i}>{feature}</li>
            ))}
          </ul>
        </GlassCard>

        <GlassCard className="project-detail-section">
          <h2 className="section-title">Tech Stack</h2>
          <div className="project-tags">
            {project.tags.map(tag => (
              <span key={tag} className="project-tag">{tag}</span>
            ))}
          </div>
        </GlassCard>
      </div>

      {related.length > 0 && (
        <section className="project-detail-section">
          <h2 className="section-title">Related Projects</h2>
          <div className="related-grid">
            {related.map(p => (
              <Link key={p.slug} to={`/projects/${p.slug}`} className="related-card" viewTransition>
                <GlassCard hover>
                  <h3 className="project-title">{p.title}</h3>
                  <p className="related-domains">{p.domains.join(' · ')}</p>
                  <span className="related-more">View project <ArrowRight size={14} /></span>
                </GlassCard>
              </Link>
            ))}
          </div>
        </section>
      )}

      <nav className="project-pager" aria-label="More projects">
        <Link to={`/projects/${previous.slug}`} className="pager-link" viewTransition>
          <ArrowLeft size={18} />
          <span><small>Previous</small>{previous.title}</span>
        </Link>
        <Link to={`/projects/${next.slug}`} className="pager-link pager-next" viewTransition>
          <span><small>Next</small>{next.title}</span>
          <ArrowRight size={18} />
        </Link>
      </nav>
    </article>
  );
};

export default ProjectDetailPage;
