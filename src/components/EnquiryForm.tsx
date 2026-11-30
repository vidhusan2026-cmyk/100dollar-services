import { useMemo, useRef, useState, type FormEvent } from 'react'
import {
  ArrowRight,
  Check,
  Copy,
  Loader2,
  Mail,
  RotateCcw,
  Send,
  ShieldCheck,
} from 'lucide-react'
import { categories, getServiceBySlug, services } from '../data/services'
import { gmailComposeLink, mailtoLink, telegramShareLink, whatsappLink } from '../config/site'
import { buildEnquirySummary, enquirySubject, type EnquiryData } from '../lib/enquiry'
import { copyToClipboard } from '../lib/clipboard'
import { buttonStyles } from './ui/buttonStyles'
import { WhatsAppIcon } from './icons/WhatsAppIcon'

type EnquiryFormProps = {
  defaultServiceSlug?: string
}

type Errors = Partial<Record<keyof EnquiryData, string>>

const timelines = [
  'Flexible — still exploring',
  'As soon as possible',
  'Within 2 weeks',
  'Within a month',
  'In 1–3 months',
]

function validate(data: EnquiryData): Errors {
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

  if (!data.service) {
    errors.service = 'Please choose the service closest to what you need.'
  }

  if (!data.timeline) {
    errors.timeline = 'Please choose a preferred timeline.'
  }

  if (!data.details.trim()) {
    errors.details = 'Tell us a little about the project.'
  } else if (data.details.trim().length < 20) {
    errors.details = 'A sentence or two helps us reply usefully — at least 20 characters.'
  }

  return errors
}

export function EnquiryForm({ defaultServiceSlug }: EnquiryFormProps) {
  const defaultService = defaultServiceSlug ? getServiceBySlug(defaultServiceSlug)?.name ?? '' : ''
  const [form, setForm] = useState<EnquiryData>({
    name: '',
    email: '',
    company: '',
    service: defaultService,
    timeline: 'Flexible — still exploring',
    details: '',
  })
  const [errors, setErrors] = useState<Errors>({})
  const [prepared, setPrepared] = useState(false)
  const [copyState, setCopyState] = useState<'idle' | 'copying' | 'copied' | 'error'>('idle')
  const summaryRef = useRef<HTMLDivElement>(null)

  const summary = useMemo(() => (prepared ? buildEnquirySummary(form) : ''), [prepared, form])

  const update = (field: keyof EnquiryData, value: string) => {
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
      document.getElementById(`enquiry-${firstField}`)?.focus()
      return
    }

    setPrepared(true)
    setCopyState('idle')
    window.setTimeout(() => {
      summaryRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }, 80)
  }

  const handleCopy = async () => {
    setCopyState('copying')
    try {
      await copyToClipboard(summary)
      setCopyState('copied')
      window.setTimeout(() => setCopyState('idle'), 4500)
    } catch {
      setCopyState('error')
    }
  }

  const handleReset = () => {
    setForm({
      name: '',
      email: '',
      company: '',
      service: defaultService,
      timeline: 'Flexible — still exploring',
      details: '',
    })
    setErrors({})
    setPrepared(false)
    setCopyState('idle')
  }

  const gmailHref = gmailComposeLink(enquirySubject(form.service), summary)
  const mailtoHref = mailtoLink(enquirySubject(form.service), summary)
  const telegramHref = telegramShareLink(summary)

  return (
    <section id="enquiry" className="scroll-mt-24 section-band py-16 sm:py-20">
      <div className="shell grid gap-10 lg:grid-cols-[0.82fr_1.18fr] lg:gap-16">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <p className="eyebrow mb-4">Enquiry builder</p>
          <h2 className="display-title text-[2.3rem] leading-[1.02] sm:text-[2.9rem]">
            A useful first message, without the blank page.
          </h2>
          <p className="mt-4 max-w-md text-[0.95rem] leading-relaxed text-muted">
            Add the essentials here and we will turn them into a tidy order summary. Copy it, or send it
            through Telegram, WhatsApp or email. Nothing is submitted automatically.
          </p>

          <ol className="mt-7 space-y-4">
            {[
              ['Choose the closest service', 'Not sure? Pick the nearest fit — we can refine it together.'],
              ['Add the essentials', 'A sentence about the goal, audience and any deadline is enough.'],
              ['Copy and send', 'Use whichever channel is easiest. Your details stay in your browser.'],
            ].map(([title, description], index) => (
              <li key={title} className="flex gap-3">
                <span className="mt-0.5 grid size-6 shrink-0 place-items-center glass-chip rounded-full text-[0.625rem] font-semibold text-gold-deep">
                  {index + 1}
                </span>
                <span>
                  <span className="block text-[0.8125rem] font-semibold text-ink">{title}</span>
                  <span className="mt-0.5 block text-xs leading-relaxed text-muted">{description}</span>
                </span>
              </li>
            ))}
          </ol>

          <div className="mt-8 flex gap-3 rounded-2xl glass-panel p-4">
            <ShieldCheck className="mt-0.5 size-4 shrink-0 text-gold-deep" aria-hidden="true" />
            <p className="text-xs leading-relaxed text-muted">
              <span className="font-semibold text-ink">Private by design.</span> This builder runs entirely
              in your browser. It does not store your details, create an account or send anything until you
              choose a channel.
            </p>
          </div>
        </div>

        <div>
          <form
            noValidate
            onSubmit={handleSubmit}
            className="rounded-2xl glass-panel p-5 sm:p-7"
          >
            <div className="grid gap-5 sm:grid-cols-2">
              <div>
                <label htmlFor="enquiry-name" className="label">
                  Your name <span className="text-gold-deep">*</span>
                </label>
                <input
                  id="enquiry-name"
                  name="name"
                  type="text"
                  autoComplete="name"
                  value={form.name}
                  onChange={(event) => update('name', event.target.value)}
                  aria-invalid={Boolean(errors.name)}
                  aria-describedby={errors.name ? 'enquiry-name-error' : undefined}
                  className="field"
                  placeholder="Alex Morgan"
                />
                {errors.name && (
                  <p id="enquiry-name-error" className="mt-1.5 text-xs text-[#a33d29]">
                    {errors.name}
                  </p>
                )}
              </div>

              <div>
                <label htmlFor="enquiry-email" className="label">
                  Email address <span className="text-gold-deep">*</span>
                </label>
                <input
                  id="enquiry-email"
                  name="email"
                  type="email"
                  inputMode="email"
                  autoComplete="email"
                  value={form.email}
                  onChange={(event) => update('email', event.target.value)}
                  aria-invalid={Boolean(errors.email)}
                  aria-describedby={errors.email ? 'enquiry-email-error' : undefined}
                  className="field"
                  placeholder="you@company.com"
                />
                {errors.email && (
                  <p id="enquiry-email-error" className="mt-1.5 text-xs text-[#a33d29]">
                    {errors.email}
                  </p>
                )}
              </div>

              <div>
                <label htmlFor="enquiry-company" className="label">
                  Company <span className="font-normal text-muted">(optional)</span>
                </label>
                <input
                  id="enquiry-company"
                  name="company"
                  type="text"
                  autoComplete="organization"
                  value={form.company}
                  onChange={(event) => update('company', event.target.value)}
                  className="field"
                  placeholder="Company or project name"
                />
              </div>

              <div>
                <label htmlFor="enquiry-timeline" className="label">
                  Preferred timeline
                </label>
                <select
                  id="enquiry-timeline"
                  name="timeline"
                  value={form.timeline}
                  onChange={(event) => update('timeline', event.target.value)}
                  aria-invalid={Boolean(errors.timeline)}
                  aria-describedby={errors.timeline ? 'enquiry-timeline-error' : undefined}
                  className="field pr-9"
                >
                  {timelines.map((timeline) => (
                    <option key={timeline} value={timeline}>
                      {timeline}
                    </option>
                  ))}
                </select>
                {errors.timeline && (
                  <p id="enquiry-timeline-error" className="mt-1.5 text-xs text-[#a33d29]">
                    {errors.timeline}
                  </p>
                )}
              </div>
            </div>

            <div className="mt-5">
              <label htmlFor="enquiry-service" className="label">
                Service <span className="text-gold-deep">*</span>
              </label>
              <select
                id="enquiry-service"
                name="service"
                value={form.service}
                onChange={(event) => update('service', event.target.value)}
                aria-invalid={Boolean(errors.service)}
                aria-describedby={errors.service ? 'enquiry-service-error' : undefined}
                className="field pr-9"
              >
                <option value="">Choose the closest service…</option>
                {categories.map((category) => {
                  const categoryServices = services.filter((service) => service.category === category.slug)
                  return (
                    <optgroup key={category.slug} label={category.name}>
                      {categoryServices.map((service) => (
                        <option key={service.slug} value={service.name}>
                          {service.name}
                        </option>
                      ))}
                    </optgroup>
                  )
                })}
              </select>
              {errors.service && (
                <p id="enquiry-service-error" className="mt-1.5 text-xs text-[#a33d29]">
                  {errors.service}
                </p>
              )}
            </div>

            <div className="mt-5">
              <label htmlFor="enquiry-details" className="label">
                Project details <span className="text-gold-deep">*</span>
              </label>
              <textarea
                id="enquiry-details"
                name="details"
                rows={5}
                value={form.details}
                onChange={(event) => update('details', event.target.value)}
                aria-invalid={Boolean(errors.details)}
                aria-describedby={errors.details ? 'enquiry-details-error' : 'enquiry-details-hint'}
                className="field resize-y"
                placeholder="What are you trying to achieve? Who is it for? Is there a deadline or anything already in place?"
              />
              {errors.details ? (
                <p id="enquiry-details-error" className="mt-1.5 text-xs text-[#a33d29]">
                  {errors.details}
                </p>
              ) : (
                <p id="enquiry-details-hint" className="mt-1.5 text-xs text-muted">
                  A few sentences is plenty. Please do not include passwords or payment details.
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
                Build my enquiry
                <ArrowRight className="size-4" aria-hidden="true" />
              </button>
              <p className="text-[0.6875rem] leading-relaxed text-muted">
                No account. No payment details. No data stored on this site.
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
                    Summary ready
                  </p>
                  <h3 className="mt-1 font-display text-2xl leading-tight text-ink">Your order summary</h3>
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
                  {summary}
                </pre>

                <div className="mt-4 flex flex-wrap gap-2">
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
                    {copyState === 'copied' ? 'Copied' : 'Copy order summary'}
                  </button>
                  <a
                    href={telegramHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={buttonStyles({ variant: 'gold', size: 'sm' })}
                  >
                    <Send className="size-3.5" aria-hidden="true" />
                    Send via Telegram
                  </a>
                  <a
                    href={gmailHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={buttonStyles({ variant: 'outline', size: 'sm' })}
                  >
                    <Mail className="size-3.5" aria-hidden="true" />
                    Open in Gmail
                  </a>
                  <a
                    href={whatsappLink(summary)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={buttonStyles({ variant: 'outline', size: 'sm' })}
                  >
                    <WhatsAppIcon className="size-3.5" />
                    WhatsApp
                  </a>
                  <a
                    href={mailtoHref}
                    className={buttonStyles({ variant: 'ghost', size: 'sm' })}
                  >
                    Email app
                  </a>
                </div>

                <div aria-live="polite" className="mt-3 min-h-5 text-xs">
                  {copyState === 'copied' && (
                    <p className="text-[#2f6a46]">
                      Copied. Paste it into Telegram, WhatsApp or your email app.
                    </p>
                  )}
                  {copyState === 'error' && (
                    <p className="text-[#a33d29]">
                      We could not access your clipboard. Select the summary above and copy it manually.
                    </p>
                  )}
                </div>

                <p className="mt-2 text-[0.6875rem] leading-relaxed text-muted">
                  Nothing has been sent yet. Review the summary, then send it through the channel you prefer.
                  Long messages may be shortened by some email apps — the copy button is the safest option.
                </p>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  )
}
