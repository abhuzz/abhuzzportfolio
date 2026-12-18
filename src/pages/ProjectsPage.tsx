import { Award, Download, ExternalLink } from 'lucide-react';
import GlassCard from '../components/GlassCard';
import AppStoreBadge from '../components/AppStoreBadge';
import AppStoreInfo from '../components/AppStoreInfo';
import GithubActivity from '../components/GithubActivity';
import { projects } from '../content/projects';

const ProjectsPage = () => (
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
                View <ExternalLink size={14} />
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
          <AppStoreInfo url={project.appStore ?? project.link} />
          {project.appStore && (
            <AppStoreBadge href={project.appStore} appName={project.title} />
          )}
          <div className="project-tags">
            {project.tags.map(tag => (
              <span key={tag} className="project-tag">{tag}</span>
            ))}
          </div>
        </GlassCard>
      ))}
    </div>

    <GithubActivity />
  </div>
);

export default ProjectsPage;
