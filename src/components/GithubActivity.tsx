import { ExternalLink, Github, Star } from 'lucide-react';
import GlassCard from './GlassCard';
import { formatDay, live } from '../content/live';

// Public GitHub activity, fetched at build time. Hidden if GitHub couldn't be reached.
const GithubActivity = () => {
  const github = live.github;
  if (!github) return null;

  return (
    <GlassCard className="github-activity">
      <div className="github-heading">
        <h2 className="section-title">
          <Github size={26} aria-hidden="true" /> On GitHub
        </h2>
        <a href={github.profileUrl} target="_blank" rel="noopener noreferrer" className="btn-view">
          @{github.username} <ExternalLink size={14} />
        </a>
      </div>

      <dl className="github-stats">
        <div>
          <dt>Own repositories</dt>
          <dd>{github.ownRepos}</dd>
        </div>
        <div>
          <dt>Followers</dt>
          <dd>{github.followers}</dd>
        </div>
        <div>
          <dt>On GitHub since</dt>
          <dd>{github.memberSince}</dd>
        </div>
      </dl>

      <h3 className="github-subtitle">Recently active</h3>
      <ul className="github-repos">
        {github.recent.map(repo => (
          <li key={repo.name}>
            <a href={repo.url} target="_blank" rel="noopener noreferrer" className="github-repo">
              <span className="github-repo-name">{repo.name}</span>
              {repo.description && <span className="github-repo-description">{repo.description}</span>}
              <span className="github-repo-meta">
                {repo.language && <span className="github-language">{repo.language}</span>}
                {repo.stars > 0 && (
                  <span>
                    <Star size={12} aria-hidden="true" /> {repo.stars}
                  </span>
                )}
                <span>Updated {formatDay(repo.pushedAt)}</span>
              </span>
            </a>
          </li>
        ))}
      </ul>
    </GlassCard>
  );
};

export default GithubActivity;
