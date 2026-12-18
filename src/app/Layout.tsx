import { useEffect, useRef } from 'react';
import { Outlet, useLocation, useNavigationType } from 'react-router';
import CustomCursor from '../components/CustomCursor';
import Navigation from '../components/Navigation';
import Starfield from '../magic/Starfield';
import { headFor } from './seo';
import { BUILD_YEAR } from '../content/stats';
import { formatDay, live } from '../content/live';

const Layout = () => {
  const { pathname } = useLocation();
  const navigationType = useNavigationType();
  const lastPathname = useRef(pathname);

  // A new page starts at the top. Back and forward (POP) are left to the
  // browser, which puts the visitor back where they were. Changing only the
  // query (a filter, ?page=2) does not scroll.
  useEffect(() => {
    if (lastPathname.current === pathname) return;
    lastPathname.current = pathname;
    if (navigationType !== 'POP') window.scrollTo(0, 0);
  }, [pathname, navigationType]);

  useEffect(() => {
    const head = headFor(pathname);
    document.title = head.title;
    document.querySelector('meta[name="description"]')?.setAttribute('content', head.description);
  }, [pathname]);

  return (
    <div className="app">
      <CustomCursor />
      <div className="animated-bg" />
      <Starfield />

      <Navigation />

      <main className="main-content">
        <Outlet />
      </main>

      <footer className="footer">
        <p>© {BUILD_YEAR} Abhay Korat. Lead Software Engineer | Mobile App Architect</p>
        <p className="footer-tagline">Building scalable mobile solutions • Flutter • iOS • Android</p>
        <p className="footer-updated">Live data updated {formatDay(live.fetchedAt)}</p>
      </footer>

    </div>
  );
};

export default Layout;
