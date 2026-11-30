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
import { Link } from 'react-router-dom'
import type { Service } from '../data/services'
import {
  gmailComposeLink,
  mailtoLink,
  site,
  telegramContactLink,
  telegramDisplay,
  whatsappDisplay,
  whatsappLink,
} from '../config/site'
import {
  bookingContactMethods,
  bookingSubject,
  bookingTimelines,
  buildBookingSummary,
  getBookingQuestions,
  validateBooking,
  type BookingContactMethod,
  type BookingData,
  type BookingErrors,
} from '../lib/booking'
import { copyToClipboard } from '../lib/clipboard'
import { buttonStyles } from './ui/buttonStyles'
import { WhatsAppIcon } from './icons/WhatsAppIcon'

type BookingFormProps = {
  service: Service
  categoryName: string
}

function createEmptyBooking(): BookingData {
  return {
    name: '',
    email: '',
    phone: '',
    contactMethod: 'WhatsApp',
    company: '',
    timeline: bookingTimelines[0],
    requirements: '',
    details: '',
    answers: {},
  }
}

export function BookingForm({ service, categoryName }: BookingFormProps) {
  const questions = useMemo(() => getBookingQuestions(service), [service])
  const [form, setForm] = useState<BookingData>(createEmptyBooking)
  const [errors, setErrors] = useState<BookingErrors>({})
  const [prepared, setPrepared] = useState(false)
  const [copyState, setCopyState] = useState<'idle' | 'copying' | 'copied' | 'error'>('idle')
  const [opened, setOpened] = useState<'whatsapp' | 'telegram' | 'gmail' | 'email' | null>(null)
  const summaryRef = useRef<HTMLDivElement>(null)

  const summary = useMemo(
    () => (prepared ? buildBookingSummary(service, form) : ''),
    [prepared, service, form],
  )
  const subject = bookingSubject(service)

  const update = <K extends keyof BookingData>(field: K, value: BookingData[K]) => {
    setForm((current) => ({ ...current, [field]: value }))
    if (field in errors) {
      setErrors((current) => {
        const next = { ...current }
        delete next[field as keyof BookingErrors]
        return next
      })
    }
  }

  const updateAnswer = (id: string, value: string) => {
    setForm((current) => ({ ...current, answers: { ...current.answers, [id]: value } }))
  }

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const nextErrors = validateBooking(form)
    setErrors(nextErrors)

    if (Object.keys(nextErrors).length > 0) {
      setPrepared(false)
      const firstField = Object.keys(nextErrors)[0]
      document.getElementById(`booking-${firstField}`)?.focus()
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
      await copyToClipboard(summary)
      setCopyState('copied')
      window.setTimeout(() => setCopyState('idle'), 4500)
    } catch {
      setCopyState('error')
    }
  }

  const handleTelegram = async () => {
    setOpened('telegram')
    try {
      await copyToClipboard(summary)
      setCopyState('copied')
      window.setTimeout(() => setCopyState('idle'), 4500)
    } catch {
      setCopyState('error')
    }
  }

  const handleReset = () => {
    setForm(createEmptyBooking())
    setErrors({})
    setPrepared(false)
    setCopyState('idle')
    setOpened(null)
  }

  return (
    <section id="book" className="scroll-mt-24 section-band py-16 sm:py-20">
      <div className="shell grid gap-10 lg:grid-cols-[0.82fr_1.18fr] lg:gap-16">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <p className="eyebrow mb-4">Book this service</p>
          <h2 className="display-title text-[2.3rem] leading-[1.02] sm:text-[2.9rem]">
            Start your {service.name.toLowerCase()} booking.
          </h2>
          <p className="mt-4 max-w-md text-[0.95rem] leading-relaxed text-muted">
            Answer a few questions and we will turn them into a clear booking summary. Review it, then
            send it by WhatsApp, Telegram or Gmail. Nothing is submitted automatically.
          </p>

          <div className="mt-6 rounded-2xl glass-panel p-4">
            <p className="text-[0.625rem] font-semibold uppercase tracking-[0.16em] text-muted">
              Booking
            </p>
            <p className="mt-1.5 font-display text-xl leading-tight text-ink">{service.name}</p>
            <p className="mt-1 text-xs text-muted">{categoryName}</p>
            <Link
              to="/services"
              className="mt-3 inline-flex items-center gap-1.5 text-xs font-semibold text-gold-deep transition-colors hover:text-ink"
            >
              Choose a different service
              <ArrowRight className="size-3.5" aria-hidden="true" />
            </Link>
          </div>

          <ol className="mt-7 space-y-4">
            {[
              ['Add your details', 'Name, email and the best way to reach you.'],
              ['Describe the project', 'A sentence about the goal, audience and any deadline is enough.'],
              ['Review and send', 'Check the summary, then choose WhatsApp, Telegram or Gmail.'],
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

          <div className="mt-7 space-y-2 rounded-2xl glass-panel p-4 text-xs text-muted">
            <p className="flex items-center gap-2">
              <WhatsAppIcon className="size-3.5 shrink-0 text-gold-deep" />
              WhatsApp: <span className="font-semibold text-ink">{whatsappDisplay}</span>
            </p>
            <p className="flex items-center gap-2">
              <Send className="size-3.5 shrink-0 text-gold-deep" aria-hidden="true" />
              Telegram: <span className="font-semibold text-ink">{telegramDisplay}</span>
            </p>
            <p className="flex items-center gap-2">
              <Mail className="size-3.5 shrink-0 text-gold-deep" aria-hidden="true" />
              Gmail: <span className="break-all font-semibold text-ink">{site.email}</span>
            </p>
          </div>

          <div className="mt-4 flex gap-3 rounded-2xl glass-panel p-4">
            <ShieldCheck className="mt-0.5 size-4 shrink-0 text-gold-deep" aria-hidden="true" />
            <p className="text-xs leading-relaxed text-muted">
              <span className="font-semibold text-ink">Private by design.</span> This form runs entirely in
              your browser. It does not store your details, create an account or send anything until you
              choose a channel.
            </p>
          </div>
        </div>

        <div>
          <form noValidate onSubmit={handleSubmit} className="rounded-2xl glass-panel p-5 sm:p-7">
            <div className="grid gap-5 sm:grid-cols-2">
              <div>
                <label htmlFor="booking-name" className="label">
                  Your name <span className="text-gold-deep">*</span>
                </label>
                <input
                  id="booking-name"
                  name="name"
                  type="text"
                  autoComplete="name"
                  value={form.name}
                  onChange={(event) => update('name', event.target.value)}
                  aria-invalid={Boolean(errors.name)}
                  aria-describedby={errors.name ? 'booking-name-error' : undefined}
                  className="field"
                  placeholder="Alex Morgan"
                />
                {errors.name && (
                  <p id="booking-name-error" className="mt-1.5 text-xs text-[#a33d29]">
                    {errors.name}
                  </p>
                )}
              </div>

              <div>
                <label htmlFor="booking-email" className="label">
                  Email address <span className="text-gold-deep">*</span>
                </label>
                <input
                  id="booking-email"
                  name="email"
                  type="email"
                  inputMode="email"
                  autoComplete="email"
                  value={form.email}
                  onChange={(event) => update('email', event.target.value)}
                  aria-invalid={Boolean(errors.email)}
                  aria-describedby={errors.email ? 'booking-email-error' : undefined}
                  className="field"
                  placeholder="you@company.com"
                />
                {errors.email && (
                  <p id="booking-email-error" className="mt-1.5 text-xs text-[#a33d29]">
                    {errors.email}
                  </p>
                )}
              </div>

              <div>
                <label htmlFor="booking-phone" className="label">
                  Phone / WhatsApp <span className="font-normal text-muted">(optional)</span>
                </label>
                <input
                  id="booking-phone"
                  name="phone"
                  type="tel"
                  inputMode="tel"
                  autoComplete="tel"
                  value={form.phone}
                  onChange={(event) => update('phone', event.target.value)}
                  aria-invalid={Boolean(errors.phone)}
                  aria-describedby={errors.phone ? 'booking-phone-error' : undefined}
                  className="field"
                  placeholder="+94 75 838 9576"
                />
                {errors.phone && (
                  <p id="booking-phone-error" className="mt-1.5 text-xs text-[#a33d29]">
                    {errors.phone}
                  </p>
                )}
              </div>

              <div>
                <label htmlFor="booking-company" className="label">
                  Company <span className="font-normal text-muted">(optional)</span>
                </label>
                <input
                  id="booking-company"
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
                <label htmlFor="booking-contact-method" className="label">
                  Preferred contact
                </label>
                <select
                  id="booking-contact-method"
                  name="contactMethod"
                  value={form.contactMethod}
                  onChange={(event) =>
                    update('contactMethod', event.target.value as BookingContactMethod)
                  }
                  className="field pr-9"
                >
                  {bookingContactMethods.map((method) => (
                    <option key={method} value={method}>
                      {method}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label htmlFor="booking-timeline" className="label">
                  Preferred timeline
                </label>
                <select
                  id="booking-timeline"
                  name="timeline"
                  value={form.timeline}
                  onChange={(event) => update('timeline', event.target.value)}
                  aria-invalid={Boolean(errors.timeline)}
                  aria-describedby={errors.timeline ? 'booking-timeline-error' : undefined}
                  className="field pr-9"
                >
                  {bookingTimelines.map((timeline) => (
                    <option key={timeline} value={timeline}>
                      {timeline}
                    </option>
                  ))}
                </select>
                {errors.timeline && (
                  <p id="booking-timeline-error" className="mt-1.5 text-xs text-[#a33d29]">
                    {errors.timeline}
                  </p>
                )}
              </div>
            </div>

            <div className="mt-6 rounded-xl glass-soft p-4 sm:p-5">
              <p className="text-[0.625rem] font-semibold uppercase tracking-[0.16em] text-muted">
                A few questions about {service.name}
              </p>
              <div className="mt-4 space-y-4">
                {questions.map((question, index) => (
                  <div key={question.id}>
                    <label htmlFor={`booking-q-${question.id}`} className="label">
                      {index + 1}. {question.label}
                    </label>
                    <textarea
                      id={`booking-q-${question.id}`}
                      name={question.id}
                      rows={2}
                      value={form.answers[question.id] ?? ''}
                      onChange={(event) => updateAnswer(question.id, event.target.value)}
                      className="field resize-y"
                      placeholder={question.placeholder}
                    />
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-5">
              <label htmlFor="booking-requirements" className="label">
                Project requirements <span className="text-gold-deep">*</span>
              </label>
              <textarea
                id="booking-requirements"
                name="requirements"
                rows={5}
                value={form.requirements}
                onChange={(event) => update('requirements', event.target.value)}
                aria-invalid={Boolean(errors.requirements)}
                aria-describedby={
                  errors.requirements ? 'booking-requirements-error' : 'booking-requirements-hint'
                }
                className="field resize-y"
                placeholder="What are you trying to achieve? Who is it for? What already exists, and is there a deadline?"
              />
              {errors.requirements ? (
                <p id="booking-requirements-error" className="mt-1.5 text-xs text-[#a33d29]">
                  {errors.requirements}
                </p>
              ) : (
                <p id="booking-requirements-hint" className="mt-1.5 text-xs text-muted">
                  A few sentences is plenty. Please do not include passwords or payment details.
                </p>
              )}
            </div>

            <div className="mt-5">
              <label htmlFor="booking-details" className="label">
                Additional details <span className="font-normal text-muted">(optional)</span>
              </label>
              <textarea
                id="booking-details"
                name="details"
                rows={3}
                value={form.details}
                onChange={(event) => update('details', event.target.value)}
                className="field resize-y"
                placeholder="Links, references, budget context or anything else that would help."
              />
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
                Review my booking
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
                    Booking summary ready
                  </p>
                  <h3 className="mt-1 font-display text-2xl leading-tight text-ink">Your booking</h3>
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
                <pre className="max-h-72 overflow-auto whitespace-pre-wrap break-words rounded-xl glass-panel p-4 font-sans text-[0.8125rem] leading-relaxed text-ink">
                  {summary}
                </pre>

                <div className="mt-4 flex flex-wrap gap-2">
                  <a
                    href={whatsappLink(summary)}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => setOpened('whatsapp')}
                    className={buttonStyles({ size: 'sm' })}
                  >
                    <WhatsAppIcon className="size-3.5" />
                    Book via WhatsApp
                  </a>
                  <a
                    href={telegramContactLink()}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={handleTelegram}
                    className={buttonStyles({ variant: 'gold', size: 'sm' })}
                  >
                    <Send className="size-3.5" aria-hidden="true" />
                    Book via Telegram
                  </a>
                  <a
                    href={gmailComposeLink(subject, summary)}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => setOpened('gmail')}
                    className={buttonStyles({ variant: 'outline', size: 'sm' })}
                  >
                    <Mail className="size-3.5" aria-hidden="true" />
                    Book via Gmail
                  </a>
                  <a
                    href={mailtoLink(subject, summary)}
                    onClick={() => setOpened('email')}
                    className={buttonStyles({ variant: 'ghost', size: 'sm' })}
                  >
                    Email app
                  </a>
                  <button
                    type="button"
                    onClick={handleCopy}
                    disabled={copyState === 'copying'}
                    className={buttonStyles({ variant: 'ghost', size: 'sm' })}
                  >
                    {copyState === 'copying' ? (
                      <Loader2 className="size-3.5 animate-spin" aria-hidden="true" />
                    ) : copyState === 'copied' ? (
                      <Check className="size-3.5" aria-hidden="true" />
                    ) : (
                      <Copy className="size-3.5" aria-hidden="true" />
                    )}
                    {copyState === 'copied' ? 'Copied' : 'Copy summary'}
                  </button>
                </div>

                <div aria-live="polite" className="mt-3 min-h-5 text-xs">
                  {copyState === 'copied' && (
                    <p className="text-[#2f6a46]">
                      Summary copied. Paste it into the WhatsApp, Telegram or email draft.
                    </p>
                  )}
                  {copyState === 'error' && (
                    <p className="text-[#a33d29]">
                      We could not access your clipboard. Select the summary above and copy it manually.
                    </p>
                  )}
                  {opened === 'whatsapp' && copyState === 'idle' && (
                    <p className="text-muted">
                      WhatsApp should open with your booking details filled in. Press send in WhatsApp to
                      confirm.
                    </p>
                  )}
                  {opened === 'telegram' && copyState === 'idle' && (
                    <p className="text-muted">
                      Telegram should open the chat with {telegramDisplay}. Paste the copied summary and
                      press send.
                    </p>
                  )}
                  {opened === 'gmail' && copyState === 'idle' && (
                    <p className="text-muted">
                      Gmail should open with the booking details. Review the draft and press send.
                    </p>
                  )}
                  {opened === 'email' && copyState === 'idle' && (
                    <p className="text-muted">
                      Your email app should open with the booking details. Review the draft and press send.
                    </p>
                  )}
                </div>

                <p className="mt-2 text-[0.6875rem] leading-relaxed text-muted">
                  Nothing has been sent yet. Review the summary, then choose a channel. If a channel
                  shortens the message, use the copy button and paste it directly.
                </p>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  )
}
