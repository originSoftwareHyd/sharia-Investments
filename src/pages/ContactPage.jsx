import { useState } from 'react'
import { Mail, ShieldCheck } from 'lucide-react'
import { Container } from '../components/common/Container'
import { SectionHeading } from '../components/common/SectionHeading'
import { Button } from '../components/common/Button'
import { Stamp } from '../components/ledger/Stamp'
import { appConfig } from '../config/appConfig'
import { useDocumentTitle } from '../hooks/useDocumentTitle'

const SUBJECTS = [
  'Investment enquiry',
  'Article question',
  'Correction / feedback',
  'General question',
  'Other',
]

const blank = { name: '', email: '', phone: '', subject: '', message: '', website: '' }

export function ContactPage() {
  useDocumentTitle('Contact')
  const [form, setForm] = useState(blank)
  const [errors, setErrors] = useState({})
  const [submitting, setSubmitting] = useState(false)
  const [sent, setSent] = useState(false)
  const [sendError, setSendError] = useState('')

  function update(field, value) {
    setForm((prev) => ({ ...prev, [field]: value }))
    setErrors((prev) => ({ ...prev, [field]: '' }))
  }

  function validate() {
    const e = {}
    if (!form.name.trim() || form.name.trim().length < 2) e.name = 'Please enter your full name.'
    if (!form.email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) e.email = 'Please enter a valid email address.'
    if (!form.subject) e.subject = 'Please select a subject.'
    if (!form.message.trim() || form.message.trim().length < 10) e.message = 'Please enter a message (at least 10 characters).'
    return e
  }

  async function handleSubmit(e) {
    e.preventDefault()
    const errs = validate()
    if (Object.keys(errs).length) { setErrors(errs); return }

    setSubmitting(true)
    setSendError('')
    try {
      // Enquiries are recorded in the Sapient Consultants admin dashboard
      const res = await fetch(appConfig.contactEndpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: form.name.trim(),
          email: form.email.trim(),
          phone: form.phone.trim() || undefined,
          subject: form.subject,
          message: form.message.trim(),
          website: form.website, // honeypot — bots fill it in
          page: window.location.pathname,
          visitorId: window.siAnalytics?.visitorId(), // links this enquiry to the visitor's clicks
        }),
      })
      if (res.ok) setSent(true)
      else if (res.status === 429) setSendError('Too many messages from your connection. Please try again in a few minutes, or email us directly.')
      else setSendError(`Your message could not be sent (error ${res.status}). Please try again, or email us directly.`)
    } catch {
      setSendError('Your message could not be sent — please check your connection and try again, or email us directly.')
    } finally {
      setSubmitting(false)
    }
  }

  if (sent) {
    return (
      <section className="page contact-page">
        <Container>
          <div className="contact-success" role="status">
            <Stamp tone="seal" size="lg" tilt={-5} className="stamp--land">Received</Stamp>
            <h1>Thank you — your message is in.</h1>
            <p>We read every message and will reply to the email address you gave.</p>
            <Button as="button" variant="quiet" onClick={() => { setForm(blank); setSent(false); setSendError('') }}>Send another message</Button>
          </div>
        </Container>
      </section>
    )
  }

  return (
    <section className="page contact-page">
      <Container className="contact-layout">
        <div className="contact-intro">
          <SectionHeading
            as="h1"
            title="Get in touch"
            description="Questions about an article, a topic you'd like covered, or a correction — send a message and we'll reply by email."
          />
          <a className="contact-email" href={`mailto:${appConfig.contactEmail}`} data-track="contact-email">
            <Mail size={18} aria-hidden="true" />
            <span><small>Or email directly</small>{appConfig.contactEmail}</span>
          </a>
          <p className="contact-note">
            <ShieldCheck size={18} aria-hidden="true" />
            <span>Articles and replies are for general education and are not personalised financial or religious advice.</span>
          </p>
        </div>

        <form className="contact-form" onSubmit={handleSubmit} noValidate aria-labelledby="contact-form-title">
          <h2 id="contact-form-title" className="contact-form__title">Message slip</h2>
          {/* Honeypot */}
          <input
            type="text"
            name="website"
            value={form.website}
            onChange={(e) => update('website', e.target.value)}
            tabIndex={-1}
            aria-hidden="true"
            style={{ display: 'none' }}
          />

          <div className="contact-form__grid">
            <label className="contact-field">
              <span>Full name *</span>
              <input
                type="text"
                value={form.name}
                onChange={(e) => update('name', e.target.value)}
                aria-invalid={Boolean(errors.name)}
                autoComplete="name"
                maxLength={120}
                placeholder="Your name"
              />
              {errors.name && <span className="contact-field__error">{errors.name}</span>}
            </label>

            <label className="contact-field">
              <span>Email *</span>
              <input
                type="email"
                value={form.email}
                onChange={(e) => update('email', e.target.value)}
                aria-invalid={Boolean(errors.email)}
                autoComplete="email"
                placeholder="you@example.com"
              />
              {errors.email && <span className="contact-field__error">{errors.email}</span>}
            </label>

            <label className="contact-field">
              <span>Phone <small>(optional)</small></span>
              <input
                type="tel"
                value={form.phone}
                onChange={(e) => update('phone', e.target.value)}
                autoComplete="tel"
                placeholder="+91 98765 43210"
              />
            </label>

            <label className="contact-field">
              <span>Subject *</span>
              <select value={form.subject} onChange={(e) => update('subject', e.target.value)} aria-invalid={Boolean(errors.subject)}>
                <option value="">Select a subject</option>
                {SUBJECTS.map((s) => <option key={s} value={s}>{s}</option>)}
              </select>
              {errors.subject && <span className="contact-field__error">{errors.subject}</span>}
            </label>

            <label className="contact-field contact-field--full">
              <span>Message *</span>
              <textarea
                rows={5}
                value={form.message}
                onChange={(e) => update('message', e.target.value)}
                aria-invalid={Boolean(errors.message)}
                placeholder="How can we help you?"
                maxLength={2000}
              />
              {errors.message && <span className="contact-field__error">{errors.message}</span>}
            </label>
          </div>

          {sendError && <p className="contact-form__error" role="alert">{sendError}</p>}

          <div className="contact-form__actions">
            <Button as="button" type="submit" disabled={submitting} data-track="contact-submit">
              {submitting ? 'Sending…' : 'Send message'}
            </Button>
            <small>Fields marked * are required.</small>
          </div>
        </form>
      </Container>
    </section>
  )
}
