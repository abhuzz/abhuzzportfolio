import { describe, expect, it } from 'vitest';
import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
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

  it('lists a constellation\'s skills when you choose it', async () => {
    const user = userEvent.setup();
    renderAt('/about');
    const [security] = screen.getAllByRole('button', { name: /^Security, \d+ skills$/ });
    await user.click(security);
    expect(security).toHaveAttribute('aria-pressed', 'true');
    expect(screen.getByText('Certificate Pinning', { selector: '.constellation-panel .skill-tag' })).toBeInTheDocument();
  });

  it('marks each role on the timeline with its start year', () => {
    renderAt('/experience');
    expect(document.querySelectorAll('.warp-stop')).toHaveLength(document.querySelectorAll('.experience-card').length);
    expect(document.querySelector('.warp-stop')?.textContent).toMatch(/^\d{4}$/);
  });

  it('opens the command palette with Ctrl+K and goes where you choose', async () => {
    const user = userEvent.setup();
    const router = createMemoryRouter(routes, { initialEntries: ['/'] });
    render(<RouterProvider router={router} />);
    await user.keyboard('{Control>}k{/Control}');
    const input = screen.getByRole('combobox');
    expect(input).toHaveFocus();
    await user.type(input, 'lekha');
    expect(screen.getByRole('option', { name: /LekhaSheet/ })).toHaveAttribute('aria-selected', 'true');
    await user.keyboard('{Enter}');
    await waitFor(() => expect(router.state.location.pathname).toBe('/projects/lekhasheet'));
  });

  it('shows the XTS highlights and architecture diagram', () => {
    renderAt('/projects/xtsapp');
    expect(screen.getByRole('heading', { level: 2, name: 'Highlights' })).toBeInTheDocument();
    expect(screen.getByRole('heading', { level: 3, name: 'Authorisation-based features' })).toBeInTheDocument();
    expect(screen.getByRole('heading', { level: 2, name: 'How it fits together' })).toBeInTheDocument();
    const layers = screen.getAllByRole('heading', { level: 3 }).filter(h => h.classList.contains('architecture-label'));
    expect(layers.map(h => h.textContent)).toEqual(expect.arrayContaining(['Broker brands', 'Real-time socket channels', 'Futures and options']));
    expect(screen.getAllByRole('img').filter(img => img.getAttribute('src')?.startsWith('/projects/xts/'))).toHaveLength(4);
  });

  it('does not show highlights or a diagram on a project without them', () => {
    renderAt('/projects/lekhasheet');
    expect(screen.queryByRole('heading', { name: 'Highlights' })).not.toBeInTheDocument();
    expect(document.querySelector('.architecture')).toBeNull();
  });

  it('puts the featured project first on the Projects page, wide, with its screenshots', () => {
    renderAt('/projects');
    const first = document.querySelector('.project-card .project-title');
    expect(first?.textContent).toBe('XTSApp');
    expect(document.querySelectorAll('.project-card-featured')).toHaveLength(1);
    expect(screen.getByText('Featured')).toBeInTheDocument();
    expect(document.querySelectorAll('.featured-shots img')).toHaveLength(4);
  });

  it('teases the featured project on Home and links to it', () => {
    renderAt('/');
    expect(screen.getByText('Featured project')).toBeInTheDocument();
    expect(screen.getByRole('link', { name: /See the project/ })).toHaveAttribute('href', '/projects/xtsapp');
  });
});

