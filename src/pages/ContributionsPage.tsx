import { useSearchParams } from 'react-router';
import { ExternalLink, BookOpen, ChevronLeft, ChevronRight, Calendar, ArrowRight } from 'lucide-react';
import GlassCard from '../components/GlassCard';
import FilterChips from '../components/FilterChips';
import { useFilterParam } from '../hooks/useFilterParam';
import { useHydrated } from '../hooks/useHydrated';
import { contributions } from '../content/contributions';
import type { ContributionItem } from '../content/contributions';

const ITEMS_PER_PAGE = 10;

// Topics come from the data, most common first, so a new topic appears by itself.
const topicCounts = new Map<string, number>();
for (const item of contributions) for (const t of item.topics) topicCounts.set(t, (topicCounts.get(t) ?? 0) + 1);
const ALL_TOPICS = [...topicCounts.keys()].sort((a, b) => topicCounts.get(b)! - topicCounts.get(a)! || a.localeCompare(b));

const matchesQuery = (item: ContributionItem, query: string) => {
  if (!query) return true;
  const text = `${item.title} ${item.subtitle} ${item.description} ${item.topics.join(' ')}`.toLowerCase();
  return query.toLowerCase().split(/\s+/).every(word => text.includes(word));
};

const ContributionsPage = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const [topic, setTopic] = useFilterParam('topic', ALL_TOPICS);
  // The query only counts once hydrated: the pre-rendered HTML has none.
  const hydrated = useHydrated();
  const query = hydrated ? (searchParams.get('q') ?? '') : '';

  const byQuery = contributions.filter(item => matchesQuery(item, query.trim()));
  const filtered = byQuery.filter(item => !topic || item.topics.includes(topic));
  const counts: Record<string, number> = {};
  for (const item of byQuery) for (const t of item.topics) counts[t] = (counts[t] ?? 0) + 1;

  const totalPages = Math.max(1, Math.ceil(filtered.length / ITEMS_PER_PAGE));
  const requestedPage = (hydrated && Number(searchParams.get('page'))) || 1;
  const currentPage = Math.min(Math.max(1, Math.floor(requestedPage)), totalPages);
  const startIdx = (currentPage - 1) * ITEMS_PER_PAGE;
  const currentItems = filtered.slice(startIdx, startIdx + ITEMS_PER_PAGE);

  const updateParams = (change: (next: URLSearchParams) => void) =>
    setSearchParams(prev => {
      const next = new URLSearchParams(prev);
      change(next);
      return next;
    }, { replace: true });

  const setQuery = (value: string) =>
    updateParams(next => {
      if (value) next.set('q', value);
      else next.delete('q');
      next.delete('page');
    });

  const clearFilters = () =>
    updateParams(next => {
      next.delete('q');
      next.delete('topic');
      next.delete('page');
    });

  const goToPage = (page: number) => {
    if (page >= 1 && page <= totalPages) {
      updateParams(next => {
        if (page === 1) next.delete('page');
        else next.set('page', String(page));
      });
      const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      window.scrollTo({ top: 0, behavior: reduced ? 'auto' : 'smooth' });
    }
  };

  return (
    <div className="page contributions-page">
      <div className="contributions-header">
        <div className="contributions-header-content">
          <BookOpen size={40} className="contributions-header-icon" />
          <div>
            <h1 className="page-title" style={{ marginBottom: '0.25rem' }}>Contribute to Learn as Much as You CAN</h1>
            <p className="contributions-subtitle">Curated resources, guides, and insights for continuous learning</p>
          </div>
        </div>
      </div>

      <div className="filter-bar">
        <input
          type="search"
          className="filter-search"
          placeholder="Search resources"
          aria-label="Search resources"
          value={query}
          onChange={e => setQuery(e.target.value)}
        />
        <FilterChips label="Topic" options={ALL_TOPICS} selected={topic} onSelect={setTopic} counts={counts} allCount={byQuery.length} />
        <p className="filter-summary" aria-live="polite">
          Showing {filtered.length} of {contributions.length} resources
          {(topic || query) && (
            <button type="button" className="filter-clear" onClick={clearFilters}>
              Clear filters
            </button>
          )}
        </p>
      </div>

      {filtered.length === 0 && (
        <GlassCard className="filter-empty">
          <p>No resources match these filters.</p>
          <button type="button" className="btn btn-secondary" onClick={clearFilters}>
            Show all resources
          </button>
        </GlassCard>
      )}

      <div className="contributions-list">
        {currentItems.map((item: ContributionItem) => {
          const hasManyLinks = item.redirectionLinks.length > 1;

          const getLinkLabel = (url: string) => {
            try {
              const hostname = new URL(url).hostname.replace('www.', '');
              if (hostname.includes('youtube')) return 'YouTube';
              if (hostname.includes('github')) return 'GitHub';
              const parts = hostname.split('.');
              return parts.length > 1 ? parts.slice(0, -1).join('.') : hostname;
            } catch { return 'Link'; }
          };

          const cardContent = (
            <GlassCard hover className="contribution-card">
              <div className="contribution-image-wrapper">
                <img
                  src={`/${item.imageUrl}`}
                  alt={item.title}
                  width={item.imageWidth}
                  height={item.imageHeight}
                  loading="lazy"
                  decoding="async"
                  className="contribution-image"
                />
              </div>
              <div className="contribution-content">
                <div className="contribution-meta">
                  <span className="contribution-date">
                    <Calendar size={14} />
                    {item.date}
                  </span>
                </div>
                <h2 className="contribution-title">{item.title}</h2>
                <p className="contribution-card-subtitle">{item.subtitle}</p>
                <p className="contribution-description">{item.description}</p>
                {hasManyLinks ? (
                  <div className="contribution-links">
                    {item.redirectionLinks.map((link, idx) => (
                      <a
                        key={idx}
                        href={link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="contribution-link-btn"
                        onClick={(e) => e.stopPropagation()}
                      >
                        <ExternalLink size={14} />
                        {getLinkLabel(link)}
                        <ArrowRight size={14} />
                      </a>
                    ))}
                  </div>
                ) : (
                  <span className="contribution-read-more">
                    Read More <ArrowRight size={16} />
                  </span>
                )}
              </div>
            </GlassCard>
          );

          if (hasManyLinks) {
            return <div key={item.id} className="contribution-card-link">{cardContent}</div>;
          }

          return (
            <a
              key={item.id}
              href={item.redirectionLinks[0]}
              target="_blank"
              rel="noopener noreferrer"
              className="contribution-card-link"
            >
              {cardContent}
            </a>
          );
        })}
      </div>

      {totalPages > 1 && (
        <div className="pagination-controls">
          <button
            className="pagination-btn"
            onClick={() => goToPage(currentPage - 1)}
            disabled={currentPage === 1}
          >
            <ChevronLeft size={20} /> Previous
          </button>
          <span className="pagination-info">Page {currentPage} of {totalPages}</span>
          <button
            className="pagination-btn"
            onClick={() => goToPage(currentPage + 1)}
            disabled={currentPage === totalPages}
          >
            Next <ChevronRight size={20} />
          </button>
        </div>
      )}

      {totalPages <= 1 && filtered.length > 0 && (
        <div className="pagination-controls">
          <span className="pagination-info">Page 1 of 1</span>
        </div>
      )}
    </div>
  );
};

export default ContributionsPage;
