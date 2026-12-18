// The site's pages, in menu order. vite.config.ts reads this list too, to
// write a copy of index.html for each page so the URLs work on GitHub Pages.
export const SITE_TITLE = 'Abhay Korat | Lead Mobile Engineer';

export const PAGES = [
  { path: '/', label: 'Home', title: SITE_TITLE },
  { path: '/about', label: 'About', title: 'About | Abhay Korat' },
  { path: '/experience', label: 'Experience', title: 'Experience | Abhay Korat' },
  { path: '/projects', label: 'Projects', title: 'Projects | Abhay Korat' },
  { path: '/contributions', label: 'Contributions', title: 'Contributions | Abhay Korat' },
  { path: '/contact', label: 'Contact', title: 'Contact | Abhay Korat' },
] as const;
