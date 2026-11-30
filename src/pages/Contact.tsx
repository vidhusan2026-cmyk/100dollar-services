import { Link } from 'react-router-dom'
import { ArrowRight, Check, Clock, Mail, MessageSquare, Send } from 'lucide-react'
import { Seo, breadcrumbJsonLd } from '../components/Seo'
import { PageHeader } from '../components/PageHeader'
import { ContactForm } from '../components/ContactForm'
import { Accordion } from '../components/ui/Accordion'
import { WhatsAppIcon } from '../components/icons/WhatsAppIcon'
import {
  gmailComposeLink,
  mailtoLink,
  site,
  telegramContactLink,
  whatsappLink,
} from '../config/site'
import { faqs } from '../data/faqs'
import { buttonStyles } from '../components/ui/buttonStyles'

const contactFaqs = faqs.filter(
  (faq) => faq.category === 'Contact' || faq.id === 'pricing' || faq.id === 'start-a-project',
)

const enquiryTypes = [
  {
    title: 'General enquiries',
    text: 'Questions about services, availability, timelines or how we work.',
  },
  {
    title: 'Feedback',
    text: 'Something worked well — or could be better. Tell us plainly; it helps.',
  },
  {
    title: 'Complaints',
    text: 'If something has gone wrong, we would rather hear it directly and put it right.',
  },
  {
    title: 'Suggestions',
    text: 'Ideas for services, the website or the way we communicate.',
  },
  {
    title: 'Project enquiries',
    text: 'A new project, a collaboration or a problem you are trying to solve.',
  },
]

export default function Contact() {
  const jsonLd = [
    breadcrumbJsonLd([
      { label: 'Home', to: '/' },
      { label: 'Contact' },
    ]),
    {
      '@context': 'https://schema.org',
      '@type': 'ContactPage',
      name: 'Contact 100 Dollar Services',
      url: `${site.url}/contact`,
      mainEntity: {
        '@type': 'Organization',
        name: site.name,
        url: site.url,
        email: site.email,
        contactPoint: {
          '@type': 'ContactPoint',
          contactType: 'customer service',
          email: site.email,
          availableLanguage: 'English',
          areaServed: 'Worldwide',
        },
      },
    },
  ]

  return (
    <>
      <Seo
        title="Contact 100 Dollar Services | Email, Telegram & WhatsApp"
        description="Contact 100 Dollar Services for general enquiries, feedback, complaints, suggestions or a new project. Reach us by email, Telegram or WhatsApp — no account or payment details required."
        path="/contact"
        jsonLd={jsonLd}
      />

      <PageHeader
        eyebrow="Contact"
        title={
          <>
            Talk to
            <br className="hidden sm:block" /> a human.
          </>
        }
        description="General enquiries, feedback, complaints and suggestions are all welcome. Choose whichever channel is easiest — we read every message and aim to reply within two working days."
        crumbs={[{ label: 'Home', to: '/' }, { label: 'Contact' }]}
      >
        <div className="mt-7 flex flex-wrap gap-2 text-[0.6875rem] text-muted">
          <span className="inline-flex items-center gap-1.5 glass-chip rounded-full px-3 py-1.5">
            <Mail className="size-3.5 text-gold-deep" aria-hidden="true" />
            Email
          </span>
          <span className="inline-flex items-center gap-1.5 glass-chip rounded-full px-3 py-1.5">
            <Send className="size-3.5 text-gold-deep" aria-hidden="true" />
            Telegram
          </span>
          <span className="inline-flex items-center gap-1.5 glass-chip rounded-full px-3 py-1.5">
            <WhatsAppIcon className="size-3.5 text-gold-deep" />
            WhatsApp
          </span>
        </div>
      </PageHeader>

      <section className="shell py-10 sm:py-14">
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          <div className="flex flex-col rounded-2xl glass-panel p-5 sm:p-6">
            <span className="grid size-10 place-items-center glass-chip rounded-xl text-gold-deep">
              <Mail className="size-[1.1rem]" aria-hidden="true" />
            </span>
            <h2 className="mt-5 font-display text-2xl leading-tight text-ink">Email</h2>
            <p className="mt-2 flex-1 text-[0.8125rem] leading-relaxed text-muted">
              Best for detailed enquiries, feedback, complaints and project briefs. Email is the most
              reliable way to reach us.
            </p>
            <a
              href={mailtoLink('General enquiry — 100 Dollar Services')}
              className="mt-4 break-all text-sm font-semibold text-ink underline decoration-gold/40 underline-offset-4 hover:text-gold-deep"
            >
              {site.email}
            </a>
            <div className="mt-4 flex flex-wrap gap-2">
              <a
                href={mailtoLink('General enquiry — 100 Dollar Services')}
                className={buttonStyles({ size: 'sm' })}
              >
                <Mail className="size-3.5" aria-hidden="true" />
                Email app
              </a>
              <a
                href={gmailComposeLink('General enquiry — 100 Dollar Services')}
                target="_blank"
                rel="noopener noreferrer"
                className={buttonStyles({ variant: 'outline', size: 'sm' })}
              >
                Open Gmail
              </a>
            </div>
          </div>

          <div className="flex flex-col rounded-2xl glass-panel p-5 sm:p-6">
            <span className="grid size-10 place-items-center glass-chip rounded-xl text-gold-deep">
              <Send className="size-[1.1rem]" aria-hidden="true" />
            </span>
            <h2 className="mt-5 font-display text-2xl leading-tight text-ink">Telegram</h2>
            <p className="mt-2 flex-1 text-[0.8125rem] leading-relaxed text-muted">
              Good for quick questions and sending a prepared booking summary. Message{' '}
              <span className="font-semibold text-ink">@Vidhusan1827</span> directly on Telegram.
            </p>
            <a
              href={telegramContactLink()}
              target="_blank"
              rel="noopener noreferrer"
              className={buttonStyles({ variant: 'outline', size: 'sm', className: 'mt-4 w-fit' })}
            >
              <Send className="size-3.5" aria-hidden="true" />
              Open Telegram
            </a>
            <p className="mt-3 text-[0.65rem] leading-relaxed text-muted">
              Opens a direct chat with @Vidhusan1827. Paste your booking summary and press send.
            </p>
          </div>

          <div className="flex flex-col rounded-2xl glass-panel p-5 sm:p-6">
            <span className="grid size-10 place-items-center glass-chip rounded-xl text-gold-deep">
              <WhatsAppIcon className="size-[1.1rem]" />
            </span>
            <h2 className="mt-5 font-display text-2xl leading-tight text-ink">WhatsApp</h2>
            <p className="mt-2 flex-1 text-[0.8125rem] leading-relaxed text-muted">
              Prefer a chat? Message{' '}
              <span className="font-semibold text-ink">+94 75 838 9576</span> with your booking details
              prefilled. It works on desktop and mobile.
            </p>
            <a
              href={whatsappLink()}
              target="_blank"
              rel="noopener noreferrer"
              className={buttonStyles({ variant: 'outline', size: 'sm', className: 'mt-4 w-fit' })}
            >
              <WhatsAppIcon className="size-3.5" />
              Open WhatsApp
            </a>
            <p className="mt-3 text-[0.65rem] leading-relaxed text-muted">
              Opens WhatsApp with a prefilled message. Nothing is sent until you press send.
            </p>
          </div>
        </div>

        <div className="mt-4 flex flex-col gap-3 glass-soft rounded-2xl px-5 py-4 text-[0.8125rem] text-muted sm:flex-row sm:items-center sm:justify-between">
          <p className="flex items-center gap-2">
            <Clock className="size-4 text-gold-deep" aria-hidden="true" />
            We aim to reply within two working days.
          </p>
          <p className="text-[0.6875rem] uppercase tracking-[0.14em] text-muted">
            Online-first · Working worldwide
          </p>
        </div>
      </section>

      <section id="enquiry" className="scroll-mt-24 section-band py-14 sm:py-20">
        <div className="shell grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
          <div>
            <p className="eyebrow">Contact form</p>
            <h2 className="display-title mt-4 text-[2.3rem] leading-[1.02] sm:text-[3rem]">
              What can we help with?
            </h2>
            <p className="mt-4 max-w-md text-[0.9rem] leading-relaxed text-muted">
              Choose a topic and write as much or as little as you like. The form prepares a message in your
              browser — nothing is sent or stored automatically.
            </p>

            <ul className="mt-7 space-y-4">
              {enquiryTypes.map((type) => (
                <li key={type.title} className="flex gap-3">
                  <span className="mt-0.5 grid size-5 shrink-0 place-items-center rounded-full bg-gold-soft text-gold-deep">
                    <Check className="size-3" aria-hidden="true" />
                  </span>
                  <span>
                    <span className="block text-[0.8125rem] font-semibold text-ink">{type.title}</span>
                    <span className="mt-0.5 block text-xs leading-relaxed text-muted">{type.text}</span>
                  </span>
                </li>
              ))}
            </ul>

            <div className="mt-7 rounded-2xl glass-panel p-4">
              <p className="text-xs leading-relaxed text-muted">
                <span className="font-semibold text-ink">Complaints:</span> please include any relevant dates,
                names and details so we can look into it properly. We will acknowledge your message and aim
                to respond within two working days.
              </p>
            </div>
          </div>

          <ContactForm />
        </div>
      </section>

      <section className="shell py-14 sm:py-20">
        <div className="grid gap-10 lg:grid-cols-[0.7fr_1.3fr] lg:gap-16">
          <div>
            <p className="eyebrow">Before you write</p>
            <h2 className="display-title mt-4 text-[2.1rem] leading-[1.03] sm:text-[2.6rem]">
              A few useful answers.
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-muted">
              Scope, pricing, timelines and how to start. If your question is not here, ask us directly.
            </p>
            <Link
              to="/faq"
              className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-ink transition-colors hover:text-gold-deep"
            >
              All FAQs
              <ArrowRight className="size-4" aria-hidden="true" />
            </Link>
          </div>
          <Accordion items={contactFaqs} defaultOpenId={contactFaqs[0]?.id} />
        </div>
      </section>

      <section className="shell pb-16 sm:pb-20">
        <div className="glass-dark flex flex-col gap-4 rounded-2xl p-6 text-paper sm:flex-row sm:items-center sm:justify-between sm:p-8">
          <div className="flex items-start gap-3">
            <MessageSquare className="mt-0.5 size-5 shrink-0 text-gold-soft" aria-hidden="true" />
            <div>
              <h2 className="font-display text-2xl leading-tight">Not sure where to start?</h2>
              <p className="mt-1 text-sm text-paper/70">
                Send a short note. We will ask the right questions and point you in a sensible direction.
              </p>
            </div>
          </div>
          <a href="#enquiry" className={buttonStyles({ variant: 'gold', size: 'md', className: 'shrink-0' })}>
            Use the form
            <ArrowRight className="size-4" aria-hidden="true" />
          </a>
        </div>
      </section>
    </>
  )
}
