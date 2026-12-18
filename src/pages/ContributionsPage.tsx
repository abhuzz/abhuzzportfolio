import { useSearchParams } from 'react-router';
import { ExternalLink, BookOpen, ChevronLeft, ChevronRight, Calendar, ArrowRight } from 'lucide-react';
import GlassCard from '../components/GlassCard';
import { contributions } from '../content/contributions';
import type { ContributionItem } from '../content/contributions';

const ITEMS_PER_PAGE = 10;

const ContributionsPage = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const totalPages = Math.max(1, Math.ceil(contributions.length / ITEMS_PER_PAGE));
  const requestedPage = Number(searchParams.get('page')) || 1;
  const currentPage = Math.min(Math.max(1, Math.floor(requestedPage)), totalPages);
  const startIdx = (currentPage - 1) * ITEMS_PER_PAGE;
  const currentItems = contributions.slice(startIdx, startIdx + ITEMS_PER_PAGE);

  const goToPage = (page: number) => {
    if (page >= 1 && page <= totalPages) {
      setSearchParams(page === 1 ? {} : { page: String(page) });
      window.scrollTo({ top: 0, behavior: 'smooth' });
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
                <img src={`/${item.imageUrl}`} alt={item.title} className="contribution-image" />
              </div>
              <div className="contribution-content">
                <div className="contribution-meta">
                  <span className="contribution-date">
                    <Calendar size={14} />
                    {item.date}
                  </span>
                </div>
                <h3 className="contribution-title">{item.title}</h3>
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

      {totalPages <= 1 && contributions.length > 0 && (
        <div className="pagination-controls">
          <span className="pagination-info">Page 1 of 1</span>
        </div>
      )}
    </div>
  );
};

export default ContributionsPage;
