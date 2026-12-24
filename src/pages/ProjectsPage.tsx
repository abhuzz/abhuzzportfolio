import { Link } from 'react-router';
import { ArrowRight, Award, Download, ExternalLink } from 'lucide-react';
import GlassCard from '../components/GlassCard';
import AppStoreBadge from '../components/AppStoreBadge';
import PlayStoreBadge from '../components/PlayStoreBadge';
import AppStoreInfo from '../components/AppStoreInfo';
import GithubActivity from '../components/GithubActivity';
import FilterChips from '../components/FilterChips';
import ProjectStatusBadge from '../components/ProjectStatusBadge';
import { useFilterParam } from '../hooks/useFilterParam';
import { ALL_DOMAINS, ALL_STACKS, projects, stacksOf } from '../content/projects';
import type { Domain, Project, Stack } from '../content/projects';

const FEATURES_ON_CARD = 3;

const countBy = <T extends string>(items: Project[], keysOf: (p: Project) => T[]) => {
  const counts: Partial<Record<T, number>> = {};
  for (const item of items) for (const key of keysOf(item)) counts[key] = (counts[key] ?? 0) + 1;
  return counts;
};

const ProjectsPage = () => {
  const [stack, setStack] = useFilterParam<Stack>('stack', ALL_STACKS);
  const [domain, setDomain] = useFilterParam<Domain>('domain', ALL_DOMAINS);

  const matchesStack = (p: Project) => !stack || stacksOf(p).includes(stack);
  const matchesDomain = (p: Project) => !domain || p.domains.includes(domain);
  // Featured projects come first; the rest keep their order.
  const visible = projects
    .filter(p => matchesStack(p) && matchesDomain(p))
    .sort((a, b) => Number(!!b.featured) - Number(!!a.featured));

  // Each group's counts respect the other group's choice.
  const byDomain = projects.filter(matchesDomain);
  const byStack = projects.filter(matchesStack);

  return (
    <div className="page projects-page">
      <div className="projects-heading">
        <h1 className="page-title">Featured Projects</h1>
        <a href="/Portfolio_Abhay_Korat.pdf" download className="btn-view">
          <Download size={18} /> Download Portfolio
        </a>
      </div>

      <div className="filter-bar">
        <FilterChips label="Stack" options={ALL_STACKS} selected={stack} onSelect={setStack} counts={countBy(byDomain, stacksOf)} allCount={byDomain.length} />
        <FilterChips label="Domain" options={ALL_DOMAINS} selected={domain} onSelect={setDomain} counts={countBy(byStack, p => p.domains)} allCount={byStack.length} />
        <p className="filter-summary" aria-live="polite">
          Showing {visible.length} of {projects.length} projects
          {(stack || domain) && (
            <button type="button" className="filter-clear" onClick={() => { setStack(null); setDomain(null); }}>
              Clear filters
            </button>
          )}
        </p>
      </div>

      {visible.length === 0 ? (
        <GlassCard className="filter-empty">
          <p>No projects match these filters.</p>
          <button type="button" className="btn btn-secondary" onClick={() => { setStack(null); setDomain(null); }}>
            Show all projects
          </button>
        </GlassCard>
      ) : (
        <div className="projects-grid">
          {visible.map(project => {
            const moreFeatures = project.features.length - FEATURES_ON_CARD;
            return (
              <GlassCard key={project.slug} hover className={`project-card ${project.featured ? 'project-card-featured' : ''}`}>
                <div className="project-header">
                  <div className="project-title-row">
                    <h2 className="project-title">
                      <Link to={`/projects/${project.slug}`} className="project-title-link" viewTransition>{project.title}</Link>
                    </h2>
                    {project.status && <ProjectStatusBadge status={project.status} />}
                    {project.featured && <span className="status-badge status-featured">Featured</span>}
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
                {project.notice && <p className="project-notice" role="note">{project.notice}</p>}
                {project.featured && project.screenshots && (
                  <ul className="featured-shots" tabIndex={0} aria-label={`${project.title} screenshots, scroll sideways`}>
                    {project.screenshots.map(shot => (
                      <li key={shot.src}>
                        <img src={shot.thumb ?? shot.src} alt={shot.alt} width={shot.width} height={shot.height} loading="lazy" decoding="async" />
                      </li>
                    ))}
                  </ul>
                )}
                <div className="project-features">
                  <h3>Key Features:</h3>
                  <ul>
                    {project.features.slice(0, FEATURES_ON_CARD).map((feature, i) => (
                      <li key={i}>{feature}</li>
                    ))}
                  </ul>
                  {moreFeatures > 0 && <p className="project-more">+{moreFeatures} more on the project page</p>}
                </div>
                <AppStoreInfo url={project.appStore ?? project.link} />
                {(project.appStore || project.playStore) && (
                  <div className="store-badges">
                    {project.appStore && <AppStoreBadge href={project.appStore} appName={project.title} />}
                    {project.playStore && <PlayStoreBadge href={project.playStore} appName={project.title} />}
                  </div>
                )}
                <div className="project-tags">
                  {project.tags.map(tag => (
                    <span key={tag} className="project-tag">{tag}</span>
                  ))}
                </div>
                <Link to={`/projects/${project.slug}`} className="project-details-link" viewTransition>
                  Project details <ArrowRight size={16} />
                </Link>
              </GlassCard>
            );
          })}
        </div>
      )}

      <GithubActivity />
    </div>
  );
};

export default ProjectsPage;
