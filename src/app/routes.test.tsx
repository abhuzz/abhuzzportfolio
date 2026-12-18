import { describe, expect, it } from 'vitest';
import { render, screen } from '@testing-library/react';
import { createMemoryRouter, RouterProvider } from 'react-router';
import { routes } from './routes';
import { PAGES } from './pages';

const renderAt = (path: string) => render(<RouterProvider router={createMemoryRouter(routes, { initialEntries: [path] })} />);

const HEADINGS: Record<string, RegExp> = {
  '/': /^Abhay Korat$/,
  '/about': /Professional Summary/,
  '/experience': /Professional Experience/,
  '/projects': /Featured Projects/,
  '/contributions': /Contribute to Learn/,
  '/contact': /How I Can Help/,
};

describe('routes', () => {
  it.each(PAGES.map(p => p.path))('renders %s with its heading and the menu marked', path => {
    renderAt(path);
    expect(screen.getAllByRole('heading', { name: HEADINGS[path] }).length).toBeGreaterThan(0);
    const page = PAGES.find(p => p.path === path)!;
    expect(screen.getByRole('link', { name: page.label })).toHaveClass('active');
  });

  it('shows the not-found page for an unknown address', () => {
    renderAt('/no-such-page');
    expect(screen.getByRole('heading', { name: 'Lost in space' })).toBeInTheDocument();
  });

  it('links every menu item to a real address', () => {
    renderAt('/');
    for (const page of PAGES) {
      expect(screen.getByRole('link', { name: page.label })).toHaveAttribute('href', page.path);
    }
  });

  it('shows a project page with its features and links back to all projects', () => {
    renderAt('/projects/sundarkand');
    expect(screen.getByRole('heading', { level: 1, name: 'Sundarkand' })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: 'Key Features' })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: /All projects/ })).toHaveAttribute('href', '/projects');
  });

  it('shows the not-found page for an unknown project', () => {
    renderAt('/projects/no-such-app');
    expect(screen.getByRole('heading', { name: 'Lost in space' })).toBeInTheDocument();
  });

  it('applies filters from the address', () => {
    renderAt('/projects?stack=flutter&domain=fintech');
    expect(screen.getByText(/Showing 3 of \d+ projects/)).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /^Flutter/ })).toHaveAttribute('aria-pressed', 'true');
  });

  it('searches the contributions from the address', () => {
    renderAt('/contributions?q=swift+tour');
    expect(screen.getByRole('heading', { name: 'A Swift Tour' })).toBeInTheDocument();
    expect(screen.queryByRole('heading', { name: 'Flutter Tutorial' })).not.toBeInTheDocument();
  });
});

