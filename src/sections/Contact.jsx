import { useState } from 'react'
import { motion } from 'framer-motion'
import {
  AlertCircle,
  ArrowUpRight,
  Check,
  CheckCircle2,
  Copy,
  MapPin,
  Send,
} from 'lucide-react'
import { CONTACT_CONTENT, PERSONAL_INFO, getGmailComposeUrl } from '../data/portfolioData'
import SectionHeading from '../components/SectionHeading'
import { GitHubIcon, LinkedInIcon, MailBrandIcon } from '../components/SocialIcons'

const INITIAL_FORM = {
  fullName: '',
  email: '',
  subject: '',
  message: '',
}

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/

function validateForm(values) {
  const errors = {}
  if (!values.fullName.trim()) {
    errors.fullName = 'Please enter your full name.'
  } else if (values.fullName.trim().length < 2) {
    errors.fullName = 'Please enter at least 2 characters.'
  }

  if (!values.email.trim()) {
    errors.email = 'Please enter your email address.'
  } else if (!EMAIL_PATTERN.test(values.email.trim())) {
    errors.email = 'Please enter a valid email address.'
  }

  if (!values.subject.trim()) {
    errors.subject = 'Please add a short subject.'
  }

  if (!values.message.trim()) {
    errors.message = 'Please write a message before sending.'
  } else if (values.message.trim().length < 10) {
    errors.message = 'Please include a bit more detail (at least 10 characters).'
  }

  return errors
}

const FORMSUBMIT_ENDPOINT = `https://formsubmit.co/ajax/${PERSONAL_INFO.email}`

export default function Contact() {
  const [form, setForm] = useState(INITIAL_FORM)
  const [errors, setErrors] = useState({})
  const [honeypot, setHoneypot] = useState('')
  const [status, setStatus] = useState('idle') // idle | submitting | success | activation | error
  const [feedbackMessage, setFeedbackMessage] = useState('')
  const [copiedEmail, setCopiedEmail] = useState(false)

  const handleChange = (event) => {
    const { name, value } = event.target
    setForm((prev) => ({ ...prev, [name]: value }))
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }))
    }
    if (status !== 'idle') {
      setStatus('idle')
      setFeedbackMessage('')
    }
  }

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PERSONAL_INFO.email)
      setCopiedEmail(true)
      window.setTimeout(() => setCopiedEmail(false), 2000)
    } catch {
      setCopiedEmail(false)
    }
  }

  const buildMailtoHref = () => {
    const subject = encodeURIComponent(form.subject.trim() || 'Portfolio Inquiry')
    const body = encodeURIComponent(
      `Name: ${form.fullName.trim()}\nEmail: ${form.email.trim()}\n\n${form.message.trim()}`
    )
    return `mailto:${PERSONAL_INFO.email}?subject=${subject}&body=${body}`
  }

  const buildGmailHref = () => {
    const bodyLines = []
    if (form.fullName.trim()) bodyLines.push(`Name: ${form.fullName.trim()}`)
    if (form.email.trim()) bodyLines.push(`Email: ${form.email.trim()}`)
    if (form.message.trim()) {
      if (bodyLines.length > 0) bodyLines.push('')
      bodyLines.push(form.message.trim())
    }
    return getGmailComposeUrl({
      subject: form.subject.trim() || 'Portfolio Inquiry',
      body: bodyLines.join('\n'),
    })
  }

  const handleSubmit = async (event) => {
    event.preventDefault()

    // Silently ignore automated spam bots filling the hidden honeypot field.
    if (honeypot.trim()) {
      return
    }

    const validationErrors = validateForm(form)
    setErrors(validationErrors)

    if (Object.keys(validationErrors).length > 0) {
      setStatus('idle')
      setFeedbackMessage('')
      return
    }

    setStatus('submitting')
    setFeedbackMessage('')

    try {
      const response = await fetch(FORMSUBMIT_ENDPOINT, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          name: form.fullName.trim(),
          email: form.email.trim(),
          subject: form.subject.trim(),
          message: form.message.trim(),
          _subject: `Portfolio Contact: ${form.subject.trim()}`,
          _replyto: form.email.trim(),
          _template: 'table',
          _captcha: 'false',
          _honey: honeypot,
        }),
      })

      const data = await response.json().catch(() => ({}))
      const isSuccess = response.ok && (data.success === true || data.success === 'true')
      const responseText = typeof data.message === 'string' ? data.message : ''

      if (isSuccess) {
        setStatus('success')
        setFeedbackMessage(
          'Thank you for reaching out. Your message has been sent directly to my inbox.'
        )
        setForm(INITIAL_FORM)
        return
      }

      if (/activat|confirm/i.test(responseText)) {
        setStatus('activation')
        setFeedbackMessage(
          `One-time setup: Please check ${PERSONAL_INFO.email} and click the FormSubmit activation link. After activating, every message will arrive directly.`
        )
        return
      }

      throw new Error(responseText || 'Unable to send message.')
    } catch {
      setStatus('error')
      setFeedbackMessage(
        'Could not send right now. Please try again in a moment, or send via your email app directly.'
      )
    }
  }

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="section-rule relative py-12 sm:py-14 lg:py-16 bg-paper-alt overflow-x-clip"
    >
      {/* Subtle quiet radial tint echoing earlier sections */}
      <div
        className="pointer-events-none absolute bottom-0 left-0 w-1/2 h-full bg-[radial-gradient(circle_at_bottom_left,rgba(53,92,138,0.06)_0%,transparent_65%)]"
        aria-hidden="true"
      />

      <div className="container-editorial relative">
        <div id="contact-heading" className="mb-8 sm:mb-9">
          <SectionHeading
            eyebrow={CONTACT_CONTENT.eyebrow}
            heading={CONTACT_CONTENT.heading}
            description={CONTACT_CONTENT.intro}
          />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 lg:gap-8 items-stretch">
          {/* Left: Deep Navy Direct Channels Card */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.16 }}
            transition={{ duration: 0.52, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-5"
          >
            <div className="relative h-full overflow-hidden rounded-lg bg-navy text-paper border border-navy-soft shadow-[0_22px_50px_-26px_rgba(21,34,56,0.45)] flex flex-col">
              <div
                className="h-1 w-full bg-linear-to-r from-[#83A6CE] via-accent to-navy-soft"
                aria-hidden="true"
              />
              <div
                className="pointer-events-none absolute -top-20 -right-20 w-56 h-56 rounded-full bg-[radial-gradient(circle,rgba(131,166,206,0.18)_0%,transparent_70%)]"
                aria-hidden="true"
              />

              <div className="relative p-6 sm:p-8 flex flex-col flex-1 justify-between">
                <div>
                  <div className="flex items-center justify-between gap-3 pb-5 border-b border-white/12">
                    <p className="font-mono text-[0.72rem] uppercase tracking-[0.14em] text-[#9EB9D8]">
                      Direct Channels
                    </p>
                    <span className="inline-flex items-center gap-1.5 text-[0.72rem] font-mono text-paper/75">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#77B28C]" aria-hidden="true" />
                      Open to connect
                    </span>
                  </div>

                  <dl className="divide-y divide-white/10 mt-1">
                    <div className="py-4 flex flex-col min-[420px]:flex-row min-[420px]:items-center justify-between gap-3">
                      <div className="flex items-start gap-3 min-w-0">
                        <span
                          className="mt-0.5 w-9 h-9 rounded-full bg-[#C53929]/20 border border-[#E06B5C]/35 inline-flex items-center justify-center text-[#F29C91] shrink-0"
                          aria-hidden="true"
                        >
                          <MailBrandIcon className="w-4 h-4" />
                        </span>
                        <div className="min-w-0">
                          <dt className="font-mono text-[0.68rem] uppercase tracking-widest text-paper/60">
                            Email
                          </dt>
                          <dd className="mt-0.5 text-[0.88rem] font-medium text-white break-all">
                            <a
                              href={getGmailComposeUrl({ subject: 'Portfolio Inquiry' })}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="hover:text-[#F29C91] transition-colors"
                            >
                              {PERSONAL_INFO.email}
                            </a>
                          </dd>
                        </div>
                      </div>
                      <button
                        type="button"
                        onClick={handleCopyEmail}
                        aria-label="Copy email address"
                        className="inline-flex items-center gap-1.5 px-2.5 py-1.5 text-[0.74rem] font-medium text-paper/85 border border-white/18 rounded-sm bg-white/6 hover:bg-white/14 hover:text-white transition-colors shrink-0 cursor-pointer"
                      >
                        {copiedEmail ? (
                          <>
                            <Check className="w-3.5 h-3.5 text-[#9EB9D8]" strokeWidth={2} aria-hidden="true" />
                            <span>Copied</span>
                          </>
                        ) : (
                          <>
                            <Copy className="w-3.5 h-3.5" strokeWidth={1.75} aria-hidden="true" />
                            <span>Copy</span>
                          </>
                        )}
                      </button>
                    </div>

                    <div className="py-4 flex items-center gap-3">
                      <span
                        className="w-9 h-9 rounded-md bg-white/8 border border-white/12 inline-flex items-center justify-center text-[#9EB9D8] shrink-0"
                        aria-hidden="true"
                      >
                        <MapPin className="w-4 h-4" strokeWidth={1.75} />
                      </span>
                      <div>
                        <dt className="font-mono text-[0.68rem] uppercase tracking-widest text-paper/60">
                          Location
                        </dt>
                        <dd className="mt-0.5 text-[0.9rem] font-medium text-white">
                          {PERSONAL_INFO.location}
                        </dd>
                      </div>
                    </div>

                    <div className="py-4">
                      <a
                        href={PERSONAL_INFO.linkedinUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group/link flex items-center justify-between gap-3 rounded-md -mx-2 px-2 py-1.5 transition-colors hover:bg-white/6"
                      >
                        <div className="flex items-center gap-3 min-w-0">
                          <span
                            className="w-9 h-9 rounded-full bg-[#0A66C2]/22 border border-[#5BA0E8]/35 inline-flex items-center justify-center text-[#7CB7F2] transition-colors duration-200 group-hover/link:bg-[#0A66C2] group-hover/link:text-white group-hover/link:border-[#0A66C2] shrink-0"
                            aria-hidden="true"
                          >
                            <LinkedInIcon className="w-4 h-4" />
                          </span>
                          <div className="min-w-0">
                            <dt className="font-mono text-[0.68rem] uppercase tracking-widest text-paper/60">
                              LinkedIn
                            </dt>
                            <dd className="mt-0.5 text-[0.88rem] font-medium text-white truncate">
                              {PERSONAL_INFO.linkedinLabel}
                            </dd>
                          </div>
                        </div>
                        <ArrowUpRight
                          className="w-4 h-4 text-paper/50 group-hover/link:text-white group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5 transition-all shrink-0"
                          strokeWidth={1.75}
                          aria-hidden="true"
                        />
                      </a>
                    </div>

                    <div className="py-4">
                      <a
                        href={PERSONAL_INFO.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group/link flex items-center justify-between gap-3 rounded-md -mx-2 px-2 py-1.5 transition-colors hover:bg-white/6"
                      >
                        <div className="flex items-center gap-3 min-w-0">
                          <span
                            className="w-9 h-9 rounded-full bg-white/10 border border-white/22 inline-flex items-center justify-center text-white/90 transition-colors duration-200 group-hover/link:bg-white group-hover/link:text-navy group-hover/link:border-white shrink-0"
                            aria-hidden="true"
                          >
                            <GitHubIcon className="w-4 h-4" />
                          </span>
                          <div className="min-w-0">
                            <dt className="font-mono text-[0.68rem] uppercase tracking-widest text-paper/60">
                              GitHub
                            </dt>
                            <dd className="mt-0.5 text-[0.88rem] font-medium text-white truncate">
                              {PERSONAL_INFO.githubLabel}
                            </dd>
                          </div>
                        </div>
                        <ArrowUpRight
                          className="w-4 h-4 text-paper/50 group-hover/link:text-white group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5 transition-all shrink-0"
                          strokeWidth={1.75}
                          aria-hidden="true"
                        />
                      </a>
                    </div>
                  </dl>
                </div>

                <p className="mt-6 pt-4 border-t border-white/12 text-[0.8rem] text-paper/62 leading-relaxed">
                  {PERSONAL_INFO.title}
                </p>
              </div>
            </div>
          </motion.div>

          {/* Right: Elevated Modern Contact Form Card */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.16 }}
            transition={{ duration: 0.54, delay: 0.05, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-7"
          >
            <div className="h-full overflow-hidden bg-surface border border-line rounded-lg shadow-[0_18px_44px_-26px_rgba(21,34,56,0.22)]">
              <div
                className="h-1 w-full bg-linear-to-r from-navy via-accent to-[#83A6CE]"
                aria-hidden="true"
              />

              <form onSubmit={handleSubmit} noValidate className="p-6 sm:p-8 lg:p-9 space-y-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label
                      htmlFor="fullName"
                      className="block text-[0.84rem] font-medium text-navy mb-1.5"
                    >
                      Full Name <span className="text-accent">*</span>
                    </label>
                    <input
                      id="fullName"
                      name="fullName"
                      type="text"
                      autoComplete="name"
                      value={form.fullName}
                      onChange={handleChange}
                      placeholder="Your full name"
                      aria-invalid={Boolean(errors.fullName)}
                      aria-describedby={errors.fullName ? 'fullName-error' : undefined}
                      className={`w-full px-4 py-2.5 text-[1rem] sm:text-[0.94rem] text-ink bg-paper border rounded-md transition-all placeholder:text-ink-muted/60 focus:outline-none focus:ring-2 ${
                        errors.fullName
                          ? 'border-red-600/80 focus:ring-red-200'
                          : 'border-line-strong hover:border-accent/50 focus:border-accent focus:bg-surface focus:ring-accent/15'
                      }`}
                    />
                    {errors.fullName && (
                      <p
                        id="fullName-error"
                        role="alert"
                        className="mt-1.5 text-[0.79rem] text-red-700"
                      >
                        {errors.fullName}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="email"
                      className="block text-[0.84rem] font-medium text-navy mb-1.5"
                    >
                      Email Address <span className="text-accent">*</span>
                    </label>
                    <input
                      id="email"
                      name="email"
                      type="email"
                      autoComplete="email"
                      value={form.email}
                      onChange={handleChange}
                      placeholder="you@example.com"
                      aria-invalid={Boolean(errors.email)}
                      aria-describedby={errors.email ? 'email-error' : undefined}
                      className={`w-full px-4 py-2.5 text-[1rem] sm:text-[0.94rem] text-ink bg-paper border rounded-md transition-all placeholder:text-ink-muted/60 focus:outline-none focus:ring-2 ${
                        errors.email
                          ? 'border-red-600/80 focus:ring-red-200'
                          : 'border-line-strong hover:border-accent/50 focus:border-accent focus:bg-surface focus:ring-accent/15'
                      }`}
                    />
                    {errors.email && (
                      <p
                        id="email-error"
                        role="alert"
                        className="mt-1.5 text-[0.79rem] text-red-700"
                      >
                        {errors.email}
                      </p>
                    )}
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="subject"
                    className="block text-[0.84rem] font-medium text-navy mb-1.5"
                  >
                    Subject <span className="text-accent">*</span>
                  </label>
                  <input
                    id="subject"
                    name="subject"
                    type="text"
                    value={form.subject}
                    onChange={handleChange}
                    placeholder="Opportunity, collaboration, or question"
                    aria-invalid={Boolean(errors.subject)}
                    aria-describedby={errors.subject ? 'subject-error' : undefined}
                    className={`w-full px-4 py-2.5 text-[1rem] sm:text-[0.94rem] text-ink bg-paper border rounded-md transition-all placeholder:text-ink-muted/60 focus:outline-none focus:ring-2 ${
                      errors.subject
                        ? 'border-red-600/80 focus:ring-red-200'
                        : 'border-line-strong hover:border-accent/50 focus:border-accent focus:bg-surface focus:ring-accent/15'
                    }`}
                  />
                  {errors.subject && (
                    <p
                      id="subject-error"
                      role="alert"
                      className="mt-1.5 text-[0.79rem] text-red-700"
                    >
                      {errors.subject}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="message"
                    className="block text-[0.84rem] font-medium text-navy mb-1.5"
                  >
                    Message <span className="text-accent">*</span>
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    rows={5}
                    value={form.message}
                    onChange={handleChange}
                    placeholder="Write your message here..."
                    aria-invalid={Boolean(errors.message)}
                    aria-describedby={errors.message ? 'message-error' : undefined}
                    className={`w-full px-4 py-2.5 text-[1rem] sm:text-[0.94rem] text-ink bg-paper border rounded-md transition-all placeholder:text-ink-muted/60 resize-y focus:outline-none focus:ring-2 ${
                      errors.message
                        ? 'border-red-600/80 focus:ring-red-200'
                        : 'border-line-strong hover:border-accent/50 focus:border-accent focus:bg-surface focus:ring-accent/15'
                    }`}
                  />
                  {errors.message && (
                    <p
                      id="message-error"
                      role="alert"
                      className="mt-1.5 text-[0.79rem] text-red-700"
                    >
                      {errors.message}
                    </p>
                  )}
                </div>

                {/* Honeypot anti-spam field hidden from humans */}
                <input
                  type="text"
                  name="_honey"
                  tabIndex={-1}
                  autoComplete="off"
                  value={honeypot}
                  onChange={(event) => setHoneypot(event.target.value)}
                  className="hidden"
                  aria-hidden="true"
                />

                {status === 'success' && (
                  <div
                    role="status"
                    className="flex items-start gap-2.5 p-4 text-[0.875rem] bg-emerald-50 border border-emerald-200 text-emerald-900 rounded-md"
                  >
                    <CheckCircle2
                      className="w-4 h-4 mt-0.5 shrink-0"
                      strokeWidth={1.85}
                      aria-hidden="true"
                    />
                    <span>{feedbackMessage}</span>
                  </div>
                )}

                {status === 'activation' && (
                  <div
                    role="status"
                    className="flex items-start gap-2.5 p-4 text-[0.875rem] bg-paper-alt border border-accent/35 text-navy rounded-md"
                  >
                    <AlertCircle
                      className="w-4 h-4 mt-0.5 text-accent shrink-0"
                      strokeWidth={1.85}
                      aria-hidden="true"
                    />
                    <span>{feedbackMessage}</span>
                  </div>
                )}

                {status === 'error' && (
                  <div
                    role="alert"
                    className="flex flex-col gap-2 p-4 text-[0.875rem] bg-red-50/80 border border-red-200 text-red-900 rounded-md"
                  >
                    <div className="flex items-start gap-2.5">
                      <AlertCircle
                        className="w-4 h-4 mt-0.5 text-red-700 shrink-0"
                        strokeWidth={1.85}
                        aria-hidden="true"
                      />
                      <span>{feedbackMessage}</span>
                    </div>
                    <div className="ml-6 flex flex-wrap items-center gap-4 text-[0.82rem]">
                      <a
                        href={buildGmailHref()}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="font-medium text-red-800 underline underline-offset-4 hover:text-red-950"
                      >
                        Compose in Gmail
                      </a>
                      <a
                        href={buildMailtoHref()}
                        className="font-medium text-red-800/85 underline underline-offset-4 hover:text-red-950"
                      >
                        Open email app
                      </a>
                    </div>
                  </div>
                )}

                <div className="pt-2 flex flex-col sm:flex-row flex-wrap items-stretch sm:items-center gap-3">
                  <button
                    type="submit"
                    disabled={status === 'submitting'}
                    className="inline-flex items-center justify-center gap-2 px-6 py-2.5 min-h-11 text-[0.875rem] font-medium bg-navy text-paper border border-navy rounded-md shadow-[0_10px_22px_-12px_rgba(21,34,56,0.45)] hover:bg-navy-soft hover:-translate-y-0.5 disabled:opacity-60 disabled:translate-y-0 transition-all duration-200 cursor-pointer"
                  >
                    <Send className="w-4 h-4 shrink-0" strokeWidth={1.75} aria-hidden="true" />
                    <span>{status === 'submitting' ? 'Sending...' : 'Send Message'}</span>
                  </button>

                  <a
                    href={buildGmailHref()}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group/gmail inline-flex items-center justify-center gap-2 px-4 py-2.5 min-h-11 text-[0.875rem] font-medium bg-paper text-navy border border-line-strong rounded-md transition-all duration-200 hover:border-[#C53929]/50 hover:bg-[#FCEEEB]/60 hover:-translate-y-0.5"
                  >
                    <MailBrandIcon className="w-3.5 h-3.5 text-[#C53929]" />
                    <span>Compose in Gmail</span>
                    <ArrowUpRight
                      className="w-3.5 h-3.5 text-ink-muted group-hover/gmail:text-[#C53929] transition-colors"
                      strokeWidth={1.8}
                      aria-hidden="true"
                    />
                  </a>
                </div>

                <p className="text-[0.76rem] text-ink-muted">
                  Send directly on this page via FormSubmit, or jump straight to a pre-filled Gmail
                  draft to {PERSONAL_INFO.email}.
                </p>
              </form>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
