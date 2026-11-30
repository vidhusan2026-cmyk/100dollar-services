import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, HelpCircle } from 'lucide-react'
import { Seo, breadcrumbJsonLd } from '../components/Seo'
import { PageHeader } from '../components/PageHeader'
import { Accordion } from '../components/ui/Accordion'
import { ContactCta } from '../components/ContactCta'
import { faqs, type Faq } from '../data/faqs'
import { cn } from '../lib/utils'
import { site } from '../config/site'
import { buttonStyles } from '../components/ui/buttonStyles'

const filterOptions: Array<'All' | Faq['category']> = [
  'All',
  'Working with us',
  'Scope & pricing',
  'Delivery',
  'Contact',
]

export default function FaqPage() {
  const [filter, setFilter] = useState<'All' | Faq['category']>('All')

  const filtered = useMemo(
    () => (filter === 'All' ? faqs : faqs.filter((faq) => faq.category === filter)),
    [filter],
  )

  const jsonLd = [
    breadcrumbJsonLd([
      { label: 'Home', to: '/' },
      { label: 'FAQ' },
    ]),
    {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: faqs.map((faq) => ({
        '@type': 'Question',
        name: faq.question,
        acceptedAnswer: {
          '@type': 'Answer',
          text: faq.answer,
        },
      })),
    },
  ]

  return (
    <>
      <Seo
        title="Frequently Asked Questions | 100 Dollar Services"
        description="Answers about working with 100 Dollar Services: pricing and scope, timelines, team structure, revisions, portfolio honesty and how to send feedback or a complaint."
        path="/faq"
        jsonLd={jsonLd}
      />

      <PageHeader
        eyebrow="FAQ"
        title={
          <>
            Straight answers,
            <br className="hidden sm:block" /> before you ask.
          </>
        }
        description="How we scope work, what things cost (and why we do not list fixed prices), how the team is structured and what happens after you get in touch."
        crumbs={[{ label: 'Home', to: '/' }, { label: 'FAQ' }]}
      />

      <section className="shell py-10 sm:py-14">
        <div className="grid gap-10 lg:grid-cols-[15rem_minmax(0,1fr)] lg:gap-14">
          <aside>
            <div className="lg:sticky lg:top-28">
              <p className="text-[0.625rem] font-semibold uppercase tracking-[0.18em] text-muted">
                Filter questions
              </p>
              <div className="mt-3 flex flex-wrap gap-1.5 lg:flex-col lg:items-start">
                {filterOptions.map((option) => (
                  <button
                    key={option}
                    type="button"
                    onClick={() => setFilter(option)}
                    aria-pressed={filter === option}
                    className={cn(
                      'rounded-full border px-3 py-1.5 text-xs font-medium transition-colors lg:w-full lg:text-left',
                      filter === option
                        ? 'border-white/10 bg-[linear-gradient(180deg,#333a45,#20242c)] text-paper shadow-[inset_0_1px_0_rgba(255,255,255,0.18),0_8px_18px_-12px_rgba(32,36,44,0.6)]'
                        : 'border-white/75 bg-white/50 text-muted hover:border-white hover:bg-white/70 hover:text-ink',
                    )}
                  >
                    {option}
                  </button>
                ))}
              </div>

              <div className="mt-7 hidden rounded-2xl glass-panel p-4 lg:block">
                <HelpCircle className="size-5 text-gold-deep" aria-hidden="true" />
                <p className="mt-3 text-sm font-semibold text-ink">Still unsure?</p>
                <p className="mt-1 text-xs leading-relaxed text-muted">
                  Ask us directly. A short question is always welcome.
                </p>
                <Link
                  to="/contact#enquiry"
                  className="mt-3 inline-flex items-center gap-1.5 text-xs font-semibold text-gold-deep hover:text-ink"
                >
                  Contact us
                  <ArrowRight className="size-3" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </aside>

          <div>
            <p className="mb-4 text-[0.8125rem] text-muted" aria-live="polite">
              {filter === 'All' ? 'All questions' : filter} · {filtered.length}{' '}
              {filtered.length === 1 ? 'answer' : 'answers'}
            </p>
            <h2 className="sr-only">Questions and answers</h2>

            <Accordion items={filtered} showCategory={filter === 'All'} defaultOpenId={filtered[0]?.id} />

            <div className="mt-8 flex flex-col gap-4 rounded-2xl glass-panel p-5 sm:flex-row sm:items-center sm:justify-between sm:p-6">
              <div>
                <h2 className="font-display text-2xl leading-tight text-ink">Question not answered?</h2>
                <p className="mt-1.5 text-sm leading-relaxed text-muted">
                  Email {site.email} or use the contact form. We will reply with a straight answer.
                </p>
              </div>
              <Link
                to="/contact#enquiry"
                className={buttonStyles({ size: 'md', className: 'shrink-0' })}
              >
                Ask us
                <ArrowRight className="size-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      <ContactCta
        title="Prefer a conversation?"
        description="Send a short note with the service, goal and any deadline. We will reply with a few useful questions and a clear next step."
      />
    </>
  )
}
