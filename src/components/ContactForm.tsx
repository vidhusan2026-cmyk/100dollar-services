import { useMemo, useRef, useState, type FormEvent } from 'react'
import { Check, Copy, Loader2, Mail, RotateCcw, Send } from 'lucide-react'
import { gmailComposeLink, mailtoLink, telegramContactLink, whatsappLink } from '../config/site'
import { buildContactMessage, contactSubject, type ContactData, type ContactTopic } from '../lib/enquiry'
import { copyToClipboard } from '../lib/clipboard'
import { buttonStyles } from './ui/buttonStyles'
import { WhatsAppIcon } from './icons/WhatsAppIcon'

const topics: ContactTopic[] = ['General enquiry', 'Feedback', 'Complaint', 'Suggestion', 'Project enquiry']

type Errors = Partial<Record<keyof ContactData, string>>

function validate(data: ContactData): Errors {
  const errors: Errors = {}

  if (!data.name.trim()) {
    errors.name = 'Please tell us your name.'
  } else if (data.name.trim().length < 2) {
    errors.name = 'That name looks a little short — please check it.'
  }

  if (!data.email.trim()) {
    errors.email = 'We need an email address to reply to.'
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(data.email.trim())) {
    errors.email = 'That email address does not look right. Check for a typo?'
  }

  if (!data.message.trim()) {
    errors.message = 'Please add a message.'
  } else if (data.message.trim().length < 10) {
    errors.message = 'A little more detail will help us respond properly.'
  }

  return errors
}

export function ContactForm() {
  const [form, setForm] = useState<ContactData>({
    name: '',
    email: '',
    topic: 'General enquiry',
    message: '',
  })
  const [errors, setErrors] = useState<Errors>({})
  const [prepared, setPrepared] = useState(false)
  const [copyState, setCopyState] = useState<'idle' | 'copying' | 'copied' | 'error'>('idle')
  const [opened, setOpened] = useState<'gmail' | 'email' | null>(null)
  const summaryRef = useRef<HTMLDivElement>(null)

  const message = useMemo(() => (prepared ? buildContactMessage(form) : ''), [prepared, form])
  const subject = contactSubject(form.topic)

  const update = (field: keyof ContactData, value: string) => {
    setForm((current) => ({ ...current, [field]: value }))
    setErrors((current) => {
      if (!current[field]) return current
      const next = { ...current }
      delete next[field]
      return next
    })
  }

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const nextErrors = validate(form)
    setErrors(nextErrors)

    if (Object.keys(nextErrors).length > 0) {
      setPrepared(false)
      const firstField = Object.keys(nextErrors)[0]
      document.getElementById(`contact-${firstField}`)?.focus()
      return
    }

    setPrepared(true)
    setOpened(null)
    setCopyState('idle')
    window.setTimeout(() => {
      summaryRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }, 80)
  }

  const handleCopy = async () => {
    setCopyState('copying')
    try {
      await copyToClipboard(message)
      setCopyState('copied')
      window.setTimeout(() => setCopyState('idle'), 4500)
    } catch {
      setCopyState('error')
    }
  }

  const handleTelegram = async () => {
    try {
      await copyToClipboard(message)
      setCopyState('copied')
      window.setTimeout(() => setCopyState('idle'), 4500)
    } catch {
      setCopyState('error')
    }
  }

  const handleReset = () => {
    setForm({ name: '', email: '', topic: 'General enquiry', message: '' })
    setErrors({})
    setPrepared(false)
    setCopyState('idle')
    setOpened(null)
  }

  return (
    <div>
      <form
        noValidate
        onSubmit={handleSubmit}
        className="rounded-2xl glass-panel p-5 sm:p-7"
      >
        <div className="grid gap-5 sm:grid-cols-2">
          <div>
            <label htmlFor="contact-name" className="label">
              Your name <span className="text-gold-deep">*</span>
            </label>
            <input
              id="contact-name"
              name="name"
              type="text"
              autoComplete="name"
              value={form.name}
              onChange={(event) => update('name', event.target.value)}
              aria-invalid={Boolean(errors.name)}
              aria-describedby={errors.name ? 'contact-name-error' : undefined}
              className="field"
              placeholder="Alex Morgan"
            />
            {errors.name && (
              <p id="contact-name-error" className="mt-1.5 text-xs text-[#a33d29]">
                {errors.name}
              </p>
            )}
          </div>

          <div>
            <label htmlFor="contact-email" className="label">
              Email address <span className="text-gold-deep">*</span>
            </label>
            <input
              id="contact-email"
              name="email"
              type="email"
              inputMode="email"
              autoComplete="email"
              value={form.email}
              onChange={(event) => update('email', event.target.value)}
              aria-invalid={Boolean(errors.email)}
              aria-describedby={errors.email ? 'contact-email-error' : undefined}
              className="field"
              placeholder="you@company.com"
            />
            {errors.email && (
              <p id="contact-email-error" className="mt-1.5 text-xs text-[#a33d29]">
                {errors.email}
              </p>
            )}
          </div>
        </div>

        <div className="mt-5">
          <label htmlFor="contact-topic" className="label">
            What is this about?
          </label>
          <select
            id="contact-topic"
            name="topic"
            value={form.topic}
            onChange={(event) => update('topic', event.target.value)}
            className="field pr-9"
          >
            {topics.map((topic) => (
              <option key={topic} value={topic}>
                {topic}
              </option>
            ))}
          </select>
          <p className="mt-1.5 text-xs text-muted">
            Feedback, complaints and suggestions are welcome. Please include any relevant dates or details.
          </p>
        </div>

        <div className="mt-5">
          <label htmlFor="contact-message" className="label">
            Your message <span className="text-gold-deep">*</span>
          </label>
          <textarea
            id="contact-message"
            name="message"
            rows={6}
            value={form.message}
            onChange={(event) => update('message', event.target.value)}
            aria-invalid={Boolean(errors.message)}
            aria-describedby={errors.message ? 'contact-message-error' : 'contact-message-hint'}
            className="field resize-y"
            placeholder="Tell us what is on your mind. If it is about a project, include the service, goal and any deadline."
          />
          {errors.message ? (
            <p id="contact-message-error" className="mt-1.5 text-xs text-[#a33d29]">
              {errors.message}
            </p>
          ) : (
            <p id="contact-message-hint" className="mt-1.5 text-xs text-muted">
              Please do not include passwords, payment details or sensitive personal information.
            </p>
          )}
        </div>

        {Object.keys(errors).length > 0 && (
          <div
            role="alert"
            className="mt-5 rounded-xl border border-[#d9b3a8] bg-[#f8ebe7] px-4 py-3 text-xs leading-relaxed text-[#8b3524]"
          >
            Please check the highlighted fields. Nothing has been sent yet.
          </div>
        )}

        <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center">
          <button type="submit" className={buttonStyles({ size: 'lg', className: 'w-full sm:w-auto' })}>
            Prepare my message
            <Mail className="size-4" aria-hidden="true" />
          </button>
          <p className="text-[0.6875rem] leading-relaxed text-muted">
            We will not send anything automatically. You choose the channel.
          </p>
        </div>
      </form>

      {prepared && (
        <div
          ref={summaryRef}
          tabIndex={-1}
          className="glass-panel animate-rise mt-6 scroll-mt-28 overflow-hidden rounded-2xl"
        >
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/70 px-5 py-4 sm:px-6">
            <div>
              <p className="flex items-center gap-2 text-[0.6875rem] font-semibold uppercase tracking-[0.18em] text-gold-deep">
                <Check className="size-3.5" aria-hidden="true" />
                Draft ready
              </p>
              <h3 className="mt-1 font-display text-2xl leading-tight text-ink">Your message</h3>
            </div>
            <button
              type="button"
              onClick={handleReset}
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-muted transition-colors hover:text-ink"
            >
              <RotateCcw className="size-3.5" aria-hidden="true" />
              Start over
            </button>
          </div>

          <div className="px-5 py-5 sm:px-6">
            <pre className="max-h-64 overflow-auto whitespace-pre-wrap break-words rounded-xl glass-panel p-4 font-sans text-[0.8125rem] leading-relaxed text-ink">
              {message}
            </pre>

            <div className="mt-4 flex flex-wrap gap-2">
              <a
                href={gmailComposeLink(subject, message)}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setOpened('gmail')}
                className={buttonStyles({ variant: 'gold', size: 'sm' })}
              >
                <Mail className="size-3.5" aria-hidden="true" />
                Open in Gmail
              </a>
              <button
                type="button"
                onClick={handleCopy}
                disabled={copyState === 'copying'}
                className={buttonStyles({ size: 'sm' })}
              >
                {copyState === 'copying' ? (
                  <Loader2 className="size-3.5 animate-spin" aria-hidden="true" />
                ) : copyState === 'copied' ? (
                  <Check className="size-3.5" aria-hidden="true" />
                ) : (
                  <Copy className="size-3.5" aria-hidden="true" />
                )}
                {copyState === 'copied' ? 'Copied' : 'Copy message'}
              </button>
              <a
                href={telegramContactLink()}
                target="_blank"
                rel="noopener noreferrer"
                onClick={handleTelegram}
                className={buttonStyles({ variant: 'outline', size: 'sm' })}
              >
                <Send className="size-3.5" aria-hidden="true" />
                Telegram
              </a>
              <a
                href={whatsappLink(message)}
                target="_blank"
                rel="noopener noreferrer"
                className={buttonStyles({ variant: 'outline', size: 'sm' })}
              >
                <WhatsAppIcon className="size-3.5" />
                WhatsApp
              </a>
              <a
                href={mailtoLink(subject, message)}
                onClick={() => setOpened('email')}
                className={buttonStyles({ variant: 'ghost', size: 'sm' })}
              >
                Email app
              </a>
            </div>

            <div aria-live="polite" className="mt-3 min-h-5 text-xs">
              {copyState === 'copied' && (
                <p className="text-[#2f6a46]">Copied. Paste it into the channel of your choice.</p>
              )}
              {copyState === 'error' && (
                <p className="text-[#a33d29]">
                  We could not access your clipboard. Select the draft above and copy it manually.
                </p>
              )}
              {opened && copyState === 'idle' && (
                <p className="text-muted">
                  {opened === 'gmail'
                    ? 'Gmail should open in a new tab. Review the draft there and press Send when you are ready.'
                    : 'Your email app should open with the draft. Review it and press Send when you are ready.'}
                </p>
              )}
            </div>

            <p className="mt-2 text-[0.6875rem] leading-relaxed text-muted">
              Nothing has been sent yet. This site does not process or store your message. If the draft is
              shortened by your email app, use the copy button and paste it directly.
            </p>
          </div>
        </div>
      )}
    </div>
  )
}
