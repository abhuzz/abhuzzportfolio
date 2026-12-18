import { Star } from 'lucide-react';
import { appStoreInfo, formatMonth } from '../content/live';

// Live App Store details for one app, fetched at build time: icon, rating
// (only once people have rated it), version and when it was last updated.
const AppStoreInfo = ({ url }: { url?: string }) => {
  const app = appStoreInfo(url);
  if (!app) return null;

  return (
    <div className="app-store-info">
      {app.icon && <img src={app.icon} alt="" width={40} height={40} className="app-store-icon" loading="lazy" />}
      <div className="app-store-facts">
        <span className="app-store-name">{app.name}</span>
        <span className="app-store-meta">
          {app.rating !== null && (
            <span className="app-store-rating">
              <Star size={13} aria-hidden="true" fill="currentColor" />
              {app.rating.toFixed(1)}
              <span className="app-store-count">({app.ratingCount.toLocaleString('en-US')} ratings)</span>
            </span>
          )}
          <span>Version {app.version}</span>
          <span>Updated {formatMonth(app.updatedAt)}</span>
        </span>
      </div>
    </div>
  );
};

export default AppStoreInfo;
