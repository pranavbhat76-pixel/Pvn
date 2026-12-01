import { useState } from 'react';
import { Send, MailWarning } from 'lucide-react';
import { profile } from '../data/profile.js';

const ENDPOINT = import.meta.env.VITE_CONTACT_FORM_ENDPOINT;

/**
 * Contact form with client-side validation.
 *
 * Delivery is real or not at all:
 * - If VITE_CONTACT_FORM_ENDPOINT is configured (e.g. Formspree or your own
 *   FastAPI backend), the form POSTs the message to it and only shows success
 *   when the endpoint confirms.
 * - If not configured, submitting opens the visitor's email client with the
 *   message pre-filled (mailto) — no fake "message sent" state.
 */
export default function ContactForm() {
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' });
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState('idle'); // idle | sending | sent | error

  const set = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }));

  const validate = () => {
    const errs = {};
    if (form.name.trim().length < 2) errs.name = 'Please enter your name.';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) errs.email = 'Please enter a valid email address.';
    if (form.subject.trim().length < 3) errs.subject = 'Please add a subject.';
    if (form.message.trim().length < 10) errs.message = 'Message should be at least 10 characters.';
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const submit = async (e) => {
    e.preventDefault();
    if (!validate()) return;

    if (!ENDPOINT) {
      const body = encodeURIComponent(
        `Name: ${form.name}\nEmail: ${form.email}\n\n${form.message}`
      );
      window.location.href = `mailto:${profile.email}?subject=${encodeURIComponent(
        `[Portfolio] ${form.subject}`
      )}&body=${body}`;
      return;
    }

    setStatus('sending');
    try {
      const res = await fetch(ENDPOINT, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify(form),
      });
      if (res.ok) {
        setStatus('sent');
        setForm({ name: '', email: '', subject: '', message: '' });
      } else {
        setStatus('error');
      }
    } catch {
      setStatus('error');
    }
  };

  return (
    <form className="contact-form" onSubmit={submit} noValidate>
      <div className="form-grid">
        <div className="field">
          <label htmlFor="cf-name">Name</label>
          <input
            id="cf-name"
            type="text"
            value={form.name}
            onChange={set('name')}
            placeholder="Your name"
            aria-invalid={!!errors.name}
          />
          {errors.name && <span className="field-error">{errors.name}</span>}
        </div>
        <div className="field">
          <label htmlFor="cf-email">Email</label>
          <input
            id="cf-email"
            type="email"
            value={form.email}
            onChange={set('email')}
            placeholder="you@example.com"
            aria-invalid={!!errors.email}
          />
          {errors.email && <span className="field-error">{errors.email}</span>}
        </div>
      </div>
      <div className="field">
        <label htmlFor="cf-subject">Subject</label>
        <input
          id="cf-subject"
          type="text"
          value={form.subject}
          onChange={set('subject')}
          placeholder="What is this about?"
          aria-invalid={!!errors.subject}
        />
        {errors.subject && <span className="field-error">{errors.subject}</span>}
      </div>
      <div className="field">
        <label htmlFor="cf-message">Message</label>
        <textarea
          id="cf-message"
          rows="5"
          value={form.message}
          onChange={set('message')}
          placeholder="Tell me about the opportunity, project or idea…"
          aria-invalid={!!errors.message}
        />
        {errors.message && <span className="field-error">{errors.message}</span>}
      </div>

      <button type="submit" className="btn btn-primary" disabled={status === 'sending'}>
        <Send size={16} aria-hidden="true" />
        {status === 'sending' ? 'Sending…' : 'Send Message'}
      </button>

      {!ENDPOINT && (
        <p className="form-note">
          <MailWarning size={14} aria-hidden="true" />
          {' '}Submitting opens your email client with this message pre-filled and addressed to{' '}
          {profile.email}.
        </p>
      )}
      {status === 'sent' && (
        <p className="form-note ok" role="status">
          Message sent. Thank you — I will get back to you soon.
        </p>
      )}
      {status === 'error' && (
        <p className="form-note err" role="alert">
          Something went wrong sending the message. Please email me directly at {profile.email}.
        </p>
      )}
    </form>
  );
}
