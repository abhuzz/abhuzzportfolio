import { useState } from 'react';
import { Link, NavLink } from 'react-router';
import { Menu, X } from 'lucide-react';
import { PAGES } from '../app/pages';
import NavTools from './NavTools';

const Navigation = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const closeMenu = () => setMenuOpen(false);

  return (
    <nav className="navbar">
      <div className="nav-content">
        <Link to="/" className="nav-brand" onClick={closeMenu} viewTransition>
          <img src="/nav-logo.png" alt="" className="nav-logo" />
          Abhay Korat
        </Link>

        <div className={`nav-links ${menuOpen ? 'nav-links-open' : ''}`}>
          {PAGES.map(page => (
            <NavLink key={page.path} to={page.path} end={page.path === '/'} onClick={closeMenu} viewTransition>
              {page.label}
            </NavLink>
          ))}
        </div>

        <NavTools />

        <button
          className="mobile-menu-btn"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label={menuOpen ? 'Close menu' : 'Open menu'}
          aria-expanded={menuOpen}
        >
          {menuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>
    </nav>
  );
};

export default Navigation;
