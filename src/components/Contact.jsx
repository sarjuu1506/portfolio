import { useState } from 'react';
import { Check, Copy, Mail, MapPin, Phone, Send } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';
import { GithubIcon, LinkedinIcon } from './BrandIcons';

const INITIAL_FORM = {
  name: '',
  email: '',
  subject: '',
  message: '',
};

export default function Contact() {
  const [form, setForm] = useState(INITIAL_FORM);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState(null);
  const [copiedEmail, setCopiedEmail] = useState(false);

  const validate = (values) => {
    const nextErrors = {};
    if (!values.name.trim() || values.name.trim().length < 2) {
      nextErrors.name = 'Please enter your name (at least 2 characters).';
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    if (!values.subject.trim() || values.subject.trim().length < 3) {
      nextErrors.subject = 'Please add a short subject.';
    }
    if (!values.message.trim() || values.message.trim().length < 10) {
      nextErrors.message = 'Please write a message (at least 10 characters).';
    }
    return nextErrors;
  };

  const handleChange = (event) => {
    const { name, value } = event.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2200);
    } catch {
      setCopiedEmail(false);
    }
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    const validationErrors = validate(form);

    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      setStatus({
        type: 'error',
        text: 'Please review the highlighted fields before sending.',
      });
      return;
    }

    const mailSubject = encodeURIComponent(`[Portfolio] ${form.subject.trim()}`);
    const mailBody = encodeURIComponent(
      `Hi Arjun,\n\nName: ${form.name.trim()}\nEmail: ${form.email.trim()}\n\n${form.message.trim()}`
    );
    const mailtoHref = `mailto:${PROFILE.email}?subject=${mailSubject}&body=${mailBody}`;

    window.location.href = mailtoHref;

    setStatus({
      type: 'success',
      text: `Your email draft is ready to send to ${PROFILE.email} via your mail app.`,
      mailtoHref,
    });
    setForm(INITIAL_FORM);
    setErrors({});
  };

  return (
    <section id="contact" className="section contact-section">
      <div className="container">
        <div className="contact-grid">
          <div className="reveal">
            <div className="section-kicker">
              <span className="section-kicker__num">05</span>
              <span>Contact</span>
            </div>
            <h2 className="section-title">Have an idea? Let&apos;s build something meaningful.</h2>
            <p className="contact-lead">
              I&apos;m open to internship opportunities, collaborations, and interesting development projects.
            </p>

            <div className="contact-cards">
              <div className="contact-card">
                <a href={`mailto:${PROFILE.email}`} className="contact-card__left">
                  <span className="contact-card__icon" aria-hidden="true">
                    <Mail size={18} />
                  </span>
                  <span>
                    <span className="contact-card__label">Email</span>
                    <span className="contact-card__value">{PROFILE.email}</span>
                  </span>
                </a>
                <button
                  type="button"
                  className="copy-btn"
                  onClick={handleCopyEmail}
                  aria-label="Copy email address"
                >
                  {copiedEmail ? <Check size={14} aria-hidden="true" /> : <Copy size={14} aria-hidden="true" />}
                  <span>{copiedEmail ? 'Copied' : 'Copy'}</span>
                </button>
              </div>

              <a href={PROFILE.phoneHref} className="contact-card">
                <span className="contact-card__left">
                  <span className="contact-card__icon" aria-hidden="true">
                    <Phone size={18} />
                  </span>
                  <span>
                    <span className="contact-card__label">Phone</span>
                    <span className="contact-card__value">{PROFILE.phone}</span>
                  </span>
                </span>
              </a>

              <div className="contact-card">
                <span className="contact-card__left">
                  <span className="contact-card__icon" aria-hidden="true">
                    <MapPin size={18} />
                  </span>
                  <span>
                    <span className="contact-card__label">Location</span>
                    <span className="contact-card__value">{PROFILE.location}</span>
                  </span>
                </span>
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.9rem' }}>
                <a
                  href={PROFILE.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="contact-card"
                >
                  <span className="contact-card__left">
                    <span className="contact-card__icon" aria-hidden="true">
                      <LinkedinIcon size={18} />
                    </span>
                    <span>
                      <span className="contact-card__label">Profile</span>
                      <span className="contact-card__value">LinkedIn</span>
                    </span>
                  </span>
                </a>

                <a
                  href={PROFILE.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="contact-card"
                >
                  <span className="contact-card__left">
                    <span className="contact-card__icon" aria-hidden="true">
                      <GithubIcon size={18} />
                    </span>
                    <span>
                      <span className="contact-card__label">Code</span>
                      <span className="contact-card__value">GitHub</span>
                    </span>
                  </span>
                </a>
              </div>
            </div>
          </div>

          <div className="contact-form-card reveal reveal-delay-1">
            <h3 className="contact-form-card__title">Send a Message</h3>
            <p className="contact-form-card__sub">
              Fill out the form below to compose a direct email to Arjun.
            </p>

            <form onSubmit={handleSubmit} noValidate>
              <div className="form-grid">
                <div className="form-field">
                  <label htmlFor="contact-name">Name</label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    placeholder="Your name"
                    value={form.name}
                    onChange={handleChange}
                    aria-invalid={Boolean(errors.name)}
                    aria-describedby={errors.name ? 'error-name' : undefined}
                    required
                  />
                  {errors.name && (
                    <span id="error-name" className="form-error">
                      {errors.name}
                    </span>
                  )}
                </div>

                <div className="form-field">
                  <label htmlFor="contact-email">Email</label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    placeholder="you@example.com"
                    value={form.email}
                    onChange={handleChange}
                    aria-invalid={Boolean(errors.email)}
                    aria-describedby={errors.email ? 'error-email' : undefined}
                    required
                  />
                  {errors.email && (
                    <span id="error-email" className="form-error">
                      {errors.email}
                    </span>
                  )}
                </div>
              </div>

              <div className="form-field">
                <label htmlFor="contact-subject">Subject</label>
                <input
                  id="contact-subject"
                  name="subject"
                  type="text"
                  placeholder="Internship opportunity / Collaboration"
                  value={form.subject}
                  onChange={handleChange}
                  aria-invalid={Boolean(errors.subject)}
                  aria-describedby={errors.subject ? 'error-subject' : undefined}
                  required
                />
                {errors.subject && (
                  <span id="error-subject" className="form-error">
                    {errors.subject}
                  </span>
                )}
              </div>

              <div className="form-field">
                <label htmlFor="contact-message">Message</label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={4}
                  placeholder="Tell me about the role, team, or project..."
                  value={form.message}
                  onChange={handleChange}
                  aria-invalid={Boolean(errors.message)}
                  aria-describedby={errors.message ? 'error-message' : undefined}
                  required
                />
                {errors.message && (
                  <span id="error-message" className="form-error">
                    {errors.message}
                  </span>
                )}
              </div>

              <button type="submit" className="btn btn--primary" style={{ width: '100%' }}>
                <Send size={17} aria-hidden="true" />
                <span>Send Message</span>
              </button>

              {status && (
                <div
                  role="status"
                  aria-live="polite"
                  className={`form-status ${
                    status.type === 'success' ? 'form-status--success' : 'form-status--error'
                  }`}
                >
                  <span>{status.text}</span>
                  {status.mailtoHref && (
                    <a
                      href={status.mailtoHref}
                      style={{ fontWeight: 700, color: '#2457E8', textDecoration: 'underline' }}
                    >
                      Re-open email client draft
                    </a>
                  )}
                </div>
              )}
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
