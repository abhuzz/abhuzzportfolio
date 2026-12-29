import { describe, expect, it } from 'vitest';
import { cleanup, render, screen, waitFor } from '@testing-library/react';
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

  it('puts the five featured projects first on the Projects page, wide, with their screenshots', () => {
    renderAt('/projects');
    const titles = [...document.querySelectorAll('.project-card .project-title')].map(h => h.textContent);
    expect(titles.slice(0, 5)).toEqual(['Shramlekha', 'XTSApp', 'BullForce', 'SurgiNav XR', 'AlleyData']);
    expect(document.querySelectorAll('.project-card-featured')).toHaveLength(5);
    expect(screen.getAllByText('Featured')).toHaveLength(5);
    expect(document.querySelectorAll('.featured-shots img')).toHaveLength(8 + 4 + 9 + 1 + 8);
  });

  it('shows BullForce\'s onboarding journey, diagram and both store links', () => {
    renderAt('/projects/bullforce');
    expect(screen.getByRole('heading', { level: 2, name: 'Onboarding journey' })).toBeInTheDocument();
    expect(document.querySelectorAll('.flow-step')).toHaveLength(9);
    expect(document.querySelector('.flow-step.is-goal')?.textContent).toMatch(/Demat account created/);
    expect(screen.getByRole('heading', { level: 2, name: 'How it fits together' })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'Download on the App Store: BullForce' })).toHaveAttribute('href', expect.stringContaining('apps.apple.com'));
    expect(screen.getByRole('link', { name: 'Get it on Google Play: BullForce' })).toHaveAttribute('href', expect.stringContaining('play.google.com'));
  });

  it('shows the store badges on the BullForce card too', () => {
    renderAt('/projects?domain=fintech');
    expect(screen.getByRole('link', { name: 'Get it on Google Play: BullForce' })).toBeInTheDocument();
  });

  it('shows Alley Data\'s feature map, highlights and both store links', () => {
    renderAt('/projects/alleydata');
    expect(screen.getByRole('heading', { level: 2, name: 'Highlights' })).toBeInTheDocument();
    expect(screen.getByRole('heading', { level: 2, name: 'What is inside the app' })).toBeInTheDocument();
    expect(screen.getByRole('heading', { level: 3, name: 'Staff menu' })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'Download on the App Store: AlleyData' })).toHaveAttribute('href', expect.stringContaining('id1367464100'));
    expect(screen.getByRole('link', { name: 'Get it on Google Play: AlleyData' })).toHaveAttribute('href', expect.stringContaining('com.datallc.alley'));
  });

  it('lets you filter the projects by the Healthcare domain', () => {
    renderAt('/projects?domain=healthcare');
    expect(screen.getByText(/Showing 2 of \d+ projects/)).toBeInTheDocument();
    const titles = [...document.querySelectorAll('.project-card .project-title')].map(h => h.textContent);
    expect(titles).toEqual(['SurgiNav XR', 'AlleyData']);
  });

  it('teases each featured project on Home and links to it', () => {
    renderAt('/');
    expect(screen.getAllByText('Featured project')).toHaveLength(5);
    expect(screen.getByRole('link', { name: /See Shramlekha/ })).toHaveAttribute('href', '/projects/shramlekha');
    expect(screen.getByRole('link', { name: /See XTSApp/ })).toHaveAttribute('href', '/projects/xtsapp');
    expect(screen.getByRole('link', { name: /See BullForce/ })).toHaveAttribute('href', '/projects/bullforce');
    expect(screen.getByRole('link', { name: /See AlleyData/ })).toHaveAttribute('href', '/projects/alleydata');
    expect(screen.getByRole('link', { name: /See SurgiNav XR/ })).toHaveAttribute('href', '/projects/surginav-xr');
  });

  it('shows Shramlekha with its App Store link, flow and architecture', () => {
    renderAt('/projects/shramlekha');
    expect(screen.getByRole('link', { name: 'Download on the App Store: Shramlekha' })).toHaveAttribute('href', 'https://apps.apple.com/us/app/shramlekha/id6804784281');
    expect(screen.getByRole('heading', { level: 2, name: 'A month with Shramlekha' })).toBeInTheDocument();
    expect(document.querySelectorAll('.flow-step')).toHaveLength(5);
    expect(screen.getByRole('heading', { level: 2, name: 'How the app is built' })).toBeInTheDocument();
  });

  it('shows the SurgiNav XR notice, results chart and measurement steps', () => {
    renderAt('/projects/surginav-xr');
    expect(screen.getByRole('note')).toHaveTextContent(/not a medical device/i);
    expect(screen.getByRole('heading', { level: 2, name: 'Results' })).toBeInTheDocument();
    expect(document.querySelectorAll('.flow-step')).toHaveLength(5);
  });

  it('shows AI skills on Home, About, Experience and Contact', () => {
    renderAt('/');
    expect(screen.getByRole('heading', { level: 2, name: /Building with AI/ })).toBeInTheDocument();
    cleanup();
    renderAt('/about');
    expect(screen.getByRole('heading', { level: 2, name: 'AI Skills' })).toBeInTheDocument();
    expect(screen.getByText('Building Agents with the Google Agent Development Toolkit (ADK)', { selector: 'strong' })).toBeInTheDocument();
    cleanup();
    renderAt('/experience');
    expect(screen.getAllByLabelText('AI skills for this role')).toHaveLength(3);
    cleanup();
    renderAt('/contact');
    expect(screen.getByRole('heading', { level: 2, name: 'AI in your product' })).toBeInTheDocument();
    expect(screen.getAllByRole('listitem').some(li => li.textContent?.includes('ChatGPT for Work'))).toBe(true);
  });
});
