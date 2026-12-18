import { describe, expect, it, vi } from 'vitest';
import { EMPTY_CONTACT, MESSAGE_MIN, sendContact, validateContact } from './contactForm';

const valid = { name: 'Asha Patel', email: 'asha@example.com', mobile: '', message: 'I would like to talk about a Flutter app.' };

describe('validateContact', () => {
  it('accepts a complete message', () => {
    expect(validateContact(valid)).toEqual({});
  });

  it('asks for every required field when the form is empty', () => {
    expect(Object.keys(validateContact(EMPTY_CONTACT)).sort()).toEqual(['email', 'message', 'name']);
  });

  it('rejects an email address without a domain', () => {
    expect(validateContact({ ...valid, email: 'asha@' }).email).toMatch(/doesn’t look right/);
  });

  it('ignores spaces around values', () => {
    expect(validateContact({ ...valid, name: '  Asha  ', email: ' asha@example.com ' })).toEqual({});
  });

  it('treats mobile as optional but checks it when given', () => {
    expect(validateContact({ ...valid, mobile: '+91 98765 43210' }).mobile).toBeUndefined();
    expect(validateContact({ ...valid, mobile: 'call me' }).mobile).toBeDefined();
    expect(validateContact({ ...valid, mobile: '12345' }).mobile).toBeDefined();
  });

  it('asks for a longer message', () => {
    expect(validateContact({ ...valid, message: 'x'.repeat(MESSAGE_MIN - 1) }).message).toMatch(/more detail/);
    expect(validateContact({ ...valid, message: 'x'.repeat(MESSAGE_MIN) }).message).toBeUndefined();
  });
});

describe('sendContact', () => {
  const form = (fields: Record<string, string>) => {
    const data = new FormData();
    Object.entries(fields).forEach(([k, v]) => data.set(k, v));
    return data;
  };

  it('posts the form and reports success', async () => {
    const fetchMock = vi.fn().mockResolvedValue(new Response('{}', { status: 200 }));
    const data = form({ name: 'Asha', _honey: '' });
    expect(await sendContact('https://example.test/form', data, fetchMock)).toBe('sent');
    expect(fetchMock).toHaveBeenCalledWith('https://example.test/form', expect.objectContaining({ method: 'POST', body: data }));
  });

  it('reports a failure for an error response or a network error', async () => {
    expect(await sendContact('u', form({}), vi.fn().mockResolvedValue(new Response('', { status: 500 })))).toBe('failed');
    expect(await sendContact('u', form({}), vi.fn().mockRejectedValue(new TypeError('offline')))).toBe('failed');
  });

  it('quietly drops a form a bot filled in', async () => {
    const fetchMock = vi.fn();
    expect(await sendContact('u', form({ _honey: 'http://spam.example' }), fetchMock)).toBe('sent');
    expect(fetchMock).not.toHaveBeenCalled();
  });
});
