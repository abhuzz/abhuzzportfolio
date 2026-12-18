import { describe, expect, it, vi } from 'vitest';
import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import ContactForm from './ContactForm';
import { FORM_ENDPOINT } from '../content/site';

const fill = async (user: ReturnType<typeof userEvent.setup>) => {
  await user.type(screen.getByLabelText(/^Name/), 'Asha Patel');
  await user.type(screen.getByLabelText(/^Email/), 'asha@example.com');
  await user.type(screen.getByLabelText(/^Message/), 'I would like to talk about a Flutter app.');
};

describe('ContactForm', () => {
  it('shows what to fix and focuses the first problem', async () => {
    const user = userEvent.setup();
    render(<ContactForm />);
    await user.click(screen.getByRole('button', { name: /send message/i }));

    expect(screen.getByText('Please enter your name.')).toBeInTheDocument();
    expect(screen.getByText('Please enter your email address.')).toBeInTheDocument();
    expect(screen.getByRole('alert')).toHaveTextContent('3 fields need a fix.');
    expect(screen.getByLabelText(/^Name/)).toHaveFocus();
    expect(screen.getByLabelText(/^Name/)).toHaveAttribute('aria-invalid', 'true');
  });

  it('checks a field when you leave it', async () => {
    const user = userEvent.setup();
    render(<ContactForm />);
    await user.type(screen.getByLabelText(/^Email/), 'asha@');
    expect(screen.queryByText(/doesn’t look right/)).not.toBeInTheDocument();
    await user.tab();
    expect(screen.getByText(/doesn’t look right/)).toBeInTheDocument();
  });

  it('sends a valid message and says thanks', async () => {
    const fetchMock = vi.spyOn(globalThis, 'fetch').mockResolvedValue(new Response('{}', { status: 200 }));
    const user = userEvent.setup();
    render(<ContactForm />);
    await fill(user);
    await user.click(screen.getByRole('button', { name: /send message/i }));

    await waitFor(() => expect(screen.getByText('Message sent')).toBeInTheDocument());
    expect(screen.getByText(/Thanks, Asha/)).toBeInTheDocument();
    expect(fetchMock).toHaveBeenCalledTimes(1);
    const [url, init] = fetchMock.mock.calls[0];
    expect(url).toBe(FORM_ENDPOINT);
    const body = (init as RequestInit).body as FormData;
    expect(body.get('email')).toBe('asha@example.com');
    expect(body.get('_honey')).toBe('');
  });

  it('offers the email address when sending fails', async () => {
    vi.spyOn(globalThis, 'fetch').mockRejectedValue(new TypeError('offline'));
    const user = userEvent.setup();
    render(<ContactForm />);
    await fill(user);
    await user.click(screen.getByRole('button', { name: /send message/i }));

    await waitFor(() => expect(screen.getByRole('alert')).toHaveTextContent('couldn’t be sent'));
    expect(screen.getByRole('link', { name: /@/ })).toHaveAttribute('href', expect.stringMatching(/^mailto:/));
  });

  it('keeps the honeypot out of reach of keyboard users', () => {
    render(<ContactForm />);
    const honeypot = document.querySelector('input[name="_honey"]');
    expect(honeypot).toHaveAttribute('tabindex', '-1');
    expect(honeypot?.closest('[aria-hidden="true"]')).not.toBeNull();
  });
});
