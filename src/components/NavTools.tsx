import { useEffect, useState } from 'react';
import { Moon, Search, Sun } from 'lucide-react';
import CommandPalette from '../magic/CommandPalette';
import { toggleTheme, useTheme } from '../app/theme';

const isTyping = (target: EventTarget | null) =>
  target instanceof HTMLElement && (target.isContentEditable || ['INPUT', 'TEXTAREA', 'SELECT'].includes(target.tagName));

// The search (⌘K) button and the theme switch in the navigation bar.
const NavTools = () => {
  const [paletteOpen, setPaletteOpen] = useState(false);
  const theme = useTheme();

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault();
        setPaletteOpen(open => !open);
      } else if (event.key === '/' && !isTyping(event.target)) {
        event.preventDefault();
        setPaletteOpen(true);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  return (
    <div className="nav-tools">
      <button type="button" className="nav-tool nav-search" onClick={() => setPaletteOpen(true)} aria-label="Search ⌘K" aria-keyshortcuts="Meta+K Control+K /" title="Search the site (⌘K or Ctrl+K)">
        <Search size={16} aria-hidden="true" />
        <span className="nav-search-label">Search</span>
        <kbd className="nav-search-kbd">⌘K</kbd>
      </button>
      <button
        type="button"
        className="nav-tool nav-theme"
        onClick={toggleTheme}
        aria-label={theme === 'light' ? 'Switch to dark theme' : 'Switch to light theme'}
        title={theme === 'light' ? 'Deep Space (dark)' : 'Nebula Light'}
      >
        {theme === 'light' ? <Moon size={18} aria-hidden="true" /> : <Sun size={18} aria-hidden="true" />}
      </button>
      <CommandPalette open={paletteOpen} onClose={() => setPaletteOpen(false)} />
    </div>
  );
};

export default NavTools;
