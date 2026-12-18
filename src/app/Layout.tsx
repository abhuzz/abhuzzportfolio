import { useEffect } from 'react';
import { Outlet, useLocation, useNavigationType } from 'react-router';
import CustomCursor from '../components/CustomCursor';
import Navigation from '../components/Navigation';
import { PAGES, SITE_TITLE } from './pages';

const Layout = () => {
  const { pathname, key } = useLocation();
  const navigationType = useNavigationType();

  // A new page starts at the top. Back and forward (POP) are left to the
  // browser, which puts the visitor back where they were.
  useEffect(() => {
    if (navigationType !== 'POP') window.scrollTo(0, 0);
  }, [key, navigationType]);

  useEffect(() => {
    const path = pathname.length > 1 ? pathname.replace(/\/+$/, '') : '/';
    const page = PAGES.find(p => p.path === path);
    document.title = page?.title ?? `Page not found | ${SITE_TITLE}`;
  }, [pathname]);

  return (
    <div className="app">
      <CustomCursor />
      <div className="animated-bg" />

      <Navigation />

      <main className="main-content">
        <Outlet />
      </main>

      <footer className="footer">
        <p>© {new Date().getFullYear()} Abhay Korat. Lead Software Engineer | Mobile App Architect</p>
        <p className="footer-tagline">Building scalable mobile solutions • Flutter • iOS • Android</p>
      </footer>

    </div>
  );
};

export default Layout;
