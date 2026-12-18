import { useSyncExternalStore } from 'react';

// Two themes: "dark" (Deep Space, the default) and "light" (Nebula Light).
// The choice is stored in localStorage. A small script in index.html applies
// it before the page is painted, so a returning visitor never sees a flash
// of the wrong theme.
export type Theme = 'dark' | 'light';

export const THEME_STORAGE_KEY = 'theme';
const listeners = new Set<() => void>();

const readTheme = (): Theme => (document.documentElement.dataset.theme === 'light' ? 'light' : 'dark');

export function setTheme(theme: Theme) {
  document.documentElement.dataset.theme = theme;
  document.querySelector('meta[name="theme-color"]')?.setAttribute('content', theme === 'light' ? '#f4f6fb' : '#0f172a');
  try {
    localStorage.setItem(THEME_STORAGE_KEY, theme);
  } catch {
    // Private mode or storage blocked: the theme still applies for this visit.
  }
  listeners.forEach(listener => listener());
}

export const toggleTheme = () => setTheme(readTheme() === 'light' ? 'dark' : 'light');

const subscribe = (listener: () => void) => {
  listeners.add(listener);
  return () => listeners.delete(listener);
};

// Pre-rendered HTML is always "dark"; the browser corrects it after hydration.
export const useTheme = () => useSyncExternalStore(subscribe, readTheme, (): Theme => 'dark');
