// The contact form's rules and sending, kept apart from the page so they can be tested.

export interface ContactValues {
  name: string;
  email: string;
  mobile: string;
  message: string;
}

export type ContactErrors = Partial<Record<keyof ContactValues, string>>;

export const EMPTY_CONTACT: ContactValues = { name: '', email: '', mobile: '', message: '' };
export const MESSAGE_MIN = 20;
export const MESSAGE_MAX = 5000;

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function validateContact(values: ContactValues): ContactErrors {
  const errors: ContactErrors = {};
  const name = values.name.trim();
  const email = values.email.trim();
  const mobile = values.mobile.trim();
  const message = values.message.trim();

  if (!name) errors.name = 'Please enter your name.';
  else if (name.length < 2) errors.name = 'Your name looks too short.';

  if (!email) errors.email = 'Please enter your email address.';
  else if (!EMAIL_PATTERN.test(email)) errors.email = 'This email address doesn’t look right.';

  if (mobile) {
    const digits = mobile.replace(/\D/g, '');
    if (!/^[+\d\s().-]+$/.test(mobile) || digits.length < 7 || digits.length > 15) {
      errors.mobile = 'Use digits, spaces or +, for example +91 98765 43210.';
    }
  }

  if (!message) errors.message = 'Please write a message.';
  else if (message.length < MESSAGE_MIN) errors.message = `A little more detail, please (at least ${MESSAGE_MIN} characters).`;
  else if (message.length > MESSAGE_MAX) errors.message = `Please keep it under ${MESSAGE_MAX} characters.`;

  return errors;
}

export type SendResult = 'sent' | 'failed';

// Posts the form to FormSubmit. A filled-in "_honey" field means a bot
// filled the form: FormSubmit drops it, and so do we, while looking successful.
export async function sendContact(endpoint: string, form: FormData, fetchImpl: typeof fetch = fetch): Promise<SendResult> {
  if (String(form.get('_honey') ?? '') !== '') return 'sent';
  try {
    const response = await fetchImpl(endpoint, { method: 'POST', body: form, headers: { Accept: 'application/json' } });
    return response.ok ? 'sent' : 'failed';
  } catch {
    return 'failed';
  }
}
