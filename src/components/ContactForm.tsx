import { useRef, useState } from 'react';
import type { ChangeEvent, FocusEvent, FormEvent } from 'react';
import { AlertCircle, Rocket, Send } from 'lucide-react';
import { CONTACT, FORM_ENDPOINT } from '../content/site';
import { EMPTY_CONTACT, MESSAGE_MAX, sendContact, validateContact } from '../lib/contactForm';
import type { ContactErrors, ContactValues } from '../lib/contactForm';

type Status = 'idle' | 'sending' | 'sent' | 'failed';
type FieldName = keyof ContactValues;

interface FieldProps {
  name: FieldName;
  label: string;
  required?: boolean;
  type?: string;
  placeholder: string;
  autoComplete: string;
  multiline?: boolean;
  value: string;
  error?: string;
  showError: boolean;
  disabled: boolean;
  onChange: (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => void;
  onBlur: (e: FocusEvent<HTMLInputElement | HTMLTextAreaElement>) => void;
}

const Field = ({ name, label, required, type = 'text', placeholder, autoComplete, multiline, value, error, showError, disabled, onChange, onBlur }: FieldProps) => {
  const invalid = showError && !!error;
  const errorId = `${name}-error`;
  const common = {
    id: name,
    name,
    value,
    placeholder,
    autoComplete,
    disabled,
    onChange,
    onBlur,
    className: `holographic-input ${invalid ? 'is-invalid' : ''}`,
    'aria-invalid': invalid,
    'aria-describedby': invalid ? errorId : undefined,
    'aria-required': required,
  };

  return (
    <div className="form-group">
      <label htmlFor={name}>
        {label}
        {required ? ' *' : <span className="optional"> (optional)</span>}
      </label>
      <div className="holographic-input-wrapper">
        {multiline ? <textarea {...common} rows={5} maxLength={MESSAGE_MAX + 200} /> : <input {...common} type={type} />}
        <div className="scan-line" />
      </div>
      {invalid && (
        <p id={errorId} className="field-error">
          <AlertCircle size={14} aria-hidden="true" /> {error}
        </p>
      )}
    </div>
  );
};

// The contact form: checks each field as you leave it, explains what to fix,
// keeps bots out with a hidden "honeypot" field, and celebrates when sent.
const ContactForm = () => {
  const [values, setValues] = useState<ContactValues>(EMPTY_CONTACT);
  const [touched, setTouched] = useState<Partial<Record<FieldName, boolean>>>({});
  const [submitted, setSubmitted] = useState(false);
  const [status, setStatus] = useState<Status>('idle');
  const formRef = useRef<HTMLFormElement>(null);

  const errors: ContactErrors = validateContact(values);
  const show = (field: FieldName) => submitted || !!touched[field];

  const onChange = (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setValues(v => ({ ...v, [e.target.name]: e.target.value }));
    if (status === 'failed') setStatus('idle');
  };
  const onBlur = (e: FocusEvent<HTMLInputElement | HTMLTextAreaElement>) =>
    setTouched(t => ({ ...t, [e.target.name]: true }));

  const onSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmitted(true);
    const firstInvalid = (Object.keys(errors) as FieldName[])[0];
    if (firstInvalid) {
      formRef.current?.querySelector<HTMLElement>(`#${firstInvalid}`)?.focus();
      return;
    }
    setStatus('sending');
    const result = await sendContact(FORM_ENDPOINT, new FormData(e.currentTarget));
    setStatus(result);
  };

  const reset = () => {
    setValues(EMPTY_CONTACT);
    setTouched({});
    setSubmitted(false);
    setStatus('idle');
  };

  if (status === 'sent') {
    return (
      <div className="contact-sent" role="status">
        <div className="sent-rocket" aria-hidden="true">
          <Rocket size={44} />
        </div>
        <h3>Message sent</h3>
        <p>Thanks, {values.name.trim().split(/\s+/)[0]}. I’ll reply to {values.email.trim()} soon.</p>
        <button type="button" className="btn btn-secondary" onClick={reset}>
          Send another message
        </button>
      </div>
    );
  }

  const sending = status === 'sending';
  const errorCount = Object.keys(errors).length;

  return (
    <form ref={formRef} className="contact-form" onSubmit={onSubmit} noValidate>
      <input type="hidden" name="_subject" value="New Contact from Portfolio" />
      <input type="hidden" name="_captcha" value="false" />
      <input type="hidden" name="_template" value="table" />
      {/* Honeypot: hidden from people, but bots fill it in. */}
      <div className="honeypot" aria-hidden="true">
        <label htmlFor="_honey">Leave this empty</label>
        <input id="_honey" type="text" name="_honey" tabIndex={-1} autoComplete="off" defaultValue="" />
      </div>

      <Field name="name" label="Name" required placeholder="Enter your name" autoComplete="name" value={values.name} error={errors.name} showError={show('name')} disabled={sending} onChange={onChange} onBlur={onBlur} />
      <Field name="email" label="Email" required type="email" placeholder="your.email@example.com" autoComplete="email" value={values.email} error={errors.email} showError={show('email')} disabled={sending} onChange={onChange} onBlur={onBlur} />
      <Field name="mobile" label="Mobile" type="tel" placeholder="+91 98765 43210" autoComplete="tel" value={values.mobile} error={errors.mobile} showError={show('mobile')} disabled={sending} onChange={onChange} onBlur={onBlur} />
      <Field name="message" label="Message" required multiline placeholder="Your message or project inquiry..." autoComplete="off" value={values.message} error={errors.message} showError={show('message')} disabled={sending} onChange={onChange} onBlur={onBlur} />

      {submitted && errorCount > 0 && (
        <div className="status-message error" role="alert">
          <AlertCircle size={20} aria-hidden="true" />
          {errorCount === 1 ? 'One field needs a fix.' : `${errorCount} fields need a fix.`}
        </div>
      )}
      {status === 'failed' && (
        <div className="status-message error" role="alert">
          <AlertCircle size={20} aria-hidden="true" />
          <span>
            The message couldn’t be sent. Please try again, or email me at <a href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a>.
          </span>
        </div>
      )}

      <button type="submit" className="btn btn-primary cosmic-button" disabled={sending} aria-busy={sending}>
        {sending ? (
          <>
            <div className="orbital-spinner" aria-hidden="true">
              <div className="orbit" />
              <div className="orbit" />
              <div className="orbit" />
            </div>
            <span>Sending…</span>
          </>
        ) : (
          <>
            <Send size={18} aria-hidden="true" />
            <span>Send Message</span>
          </>
        )}
        <div className="button-glow" />
      </button>
    </form>
  );
};

export default ContactForm;
