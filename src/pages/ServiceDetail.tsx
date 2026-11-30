import { Link, useParams } from 'react-router-dom'
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  Clock,
  FileText,
  Mail,
  Send,
} from 'lucide-react'
import { Seo, breadcrumbJsonLd } from '../components/Seo'
import { Breadcrumbs } from '../components/ui/Breadcrumbs'
import { ServiceCard } from '../components/ServiceCard'
import { BookingForm } from '../components/BookingForm'
import NotFound from './NotFound'
import {
  getCategory,
  getRelatedServices,
  getService,
  getSubcategory,
} from '../data/services'
import { mailtoLink, site, telegramContactLink, whatsappLink } from '../config/site'
import { buttonStyles } from '../components/ui/buttonStyles'
import { enquirySubject } from '../lib/enquiry'
import { WhatsAppIcon } from '../components/icons/WhatsAppIcon'

export default function ServiceDetail() {
  const { categorySlug = '', serviceSlug = '' } = useParams()
  const service = getService(categorySlug, serviceSlug)

  if (!service) {
    return <NotFound />
  }

  const category = getCategory(service.category)
  const subcategory = getSubcategory(service.category, service.subcategory)
  const related = getRelatedServices(service, 3)
  const isOngoing = /ongoing|monthly|retainer/i.test(service.timeline)

  if (!category) {
    return <NotFound />
  }

  const jsonLd = [
    breadcrumbJsonLd([
      { label: 'Home', to: '/' },
      { label: 'Services', to: '/services' },
      { label: category.name, to: `/services/${category.slug}` },
      { label: service.name },
    ]),
    {
      '@context': 'https://schema.org',
      '@type': 'Service',
      name: service.name,
      serviceType: service.name,
      description: service.summary,
      category: category.name,
      url: `${site.url}/services/${category.slug}/${service.slug}`,
      areaServed: 'Worldwide',
      provider: {
        '@type': 'Organization',
        name: site.name,
        url: site.url,
        email: site.email,
      },
    },
  ]

  const emailBody = [
    'Hello 100 Dollar Services,',
    '',
    `I would like to discuss ${service.name}.`,
    '',
    'A little about the project:',
    '',
    '— What we are trying to achieve:',
    '— Who it is for:',
    '— Any deadline:',
    '',
    'Thank you.',
  ].join('\n')

  return (
    <>
      <Seo
        title={`${service.name} | 100 Dollar Services`}
        description={`${service.summary} Scoped individually with a written proposal. Part of our ${category.name} services.`}
        path={`/services/${category.slug}/${service.slug}`}
        jsonLd={jsonLd}
      />

      <section className="border-b border-white/60">
        <div className="shell py-8 sm:py-10 lg:py-12">
          <Breadcrumbs
            items={[
              { label: 'Home', to: '/' },
              { label: 'Services', to: '/services' },
              { label: category.name, to: `/services/${category.slug}` },
              { label: service.name },
            ]}
          />

          <div className="mt-8 max-w-4xl">
            <p className="eyebrow">
              {category.name}
              {subcategory ? ` · ${subcategory.name}` : ''}
            </p>
            <h1 className="display-title mt-4 text-[2.7rem] leading-[0.98] sm:text-[3.6rem] lg:text-[4.5rem]">
              {service.name}
            </h1>
            <p className="mt-5 max-w-2xl text-[1rem] leading-relaxed text-muted sm:text-lg">
              {service.summary}
            </p>
            <div className="mt-6 flex flex-wrap items-center gap-2 text-[0.6875rem] text-muted">
              <span className="inline-flex items-center gap-1.5 glass-chip rounded-full px-3 py-1.5">
                <Clock className="size-3.5 text-gold-deep" aria-hidden="true" />
                {service.timeline}
              </span>
              <span className="inline-flex items-center gap-1.5 glass-chip rounded-full px-3 py-1.5">
                <FileText className="size-3.5 text-gold-deep" aria-hidden="true" />
                Written scope before work
              </span>
              <span className="glass-chip rounded-full px-3 py-1.5">
                No fixed prices
              </span>
            </div>
            <div className="mt-6 flex flex-wrap gap-2 lg:hidden">
              <a href="#book" className={buttonStyles({ size: 'md' })}>
                Book this service
                <ArrowRight className="size-4" aria-hidden="true" />
              </a>
              <a
                href={whatsappLink(`Hello 100 Dollar Services — I would like to book ${service.name}.`)}
                target="_blank"
                rel="noopener noreferrer"
                className={buttonStyles({ variant: 'outline', size: 'md' })}
              >
                <WhatsAppIcon className="size-4" />
                WhatsApp
              </a>
              <a
                href={telegramContactLink(`Hello 100 Dollar Services — I would like to discuss ${service.name}.`)}
                target="_blank"
                rel="noopener noreferrer"
                className={buttonStyles({ variant: 'outline', size: 'md' })}
              >
                <Send className="size-4" aria-hidden="true" />
                Telegram
              </a>
            </div>
          </div>
        </div>
      </section>

      <section className="shell py-10 sm:py-14">
        <div className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_21rem] lg:gap-14">
          <div className="min-w-0">
            <div>
              <h2 className="font-display text-[2rem] leading-tight text-ink sm:text-[2.3rem]">
                About this service
              </h2>
              <div className="mt-4 space-y-4">
                {service.description.map((paragraph) => (
                  <p key={paragraph} className="max-w-2xl text-[0.95rem] leading-relaxed text-muted">
                    {paragraph}
                  </p>
                ))}
              </div>
            </div>

            <div className="mt-10 border-t border-line pt-8">
              <h2 className="font-display text-[2rem] leading-tight text-ink sm:text-[2.3rem]">What you get</h2>
              <p className="mt-2 text-sm text-muted">
                Deliverables are confirmed in your written proposal. Typical inclusions:
              </p>
              <ul className="mt-5 grid gap-2.5 sm:grid-cols-2">
                {service.deliverables.map((deliverable) => (
                  <li
                    key={deliverable}
                    className="flex items-start gap-2.5 rounded-xl glass-panel px-3.5 py-3"
                  >
                    <span className="mt-0.5 grid size-4 shrink-0 place-items-center rounded-full bg-gold-soft text-gold-deep">
                      <Check className="size-2.5" aria-hidden="true" />
                    </span>
                    <span className="text-[0.8125rem] leading-snug text-ink">{deliverable}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-10 border-t border-line pt-8">
              <h2 className="font-display text-[2rem] leading-tight text-ink sm:text-[2.3rem]">A good fit if…</h2>
              <ul className="mt-5 space-y-3">
                {service.idealFor.map((item) => (
                  <li key={item} className="flex items-start gap-3 text-[0.9rem] leading-relaxed text-muted">
                    <ArrowRight className="mt-1 size-3.5 shrink-0 text-gold-deep" aria-hidden="true" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-10 border-t border-line pt-8">
              <h2 className="font-display text-[2rem] leading-tight text-ink sm:text-[2.3rem]">
                How it works
              </h2>
              <ol className="mt-5 space-y-5">
                {service.process.map((step, index) => (
                  <li key={step} className="flex gap-4">
                    <span className="grid size-8 shrink-0 place-items-center glass-chip rounded-full font-display text-sm text-gold-deep">
                      {String(index + 1).padStart(2, '0')}
                    </span>
                    <p className="pt-1 text-[0.9rem] leading-relaxed text-muted">{step}</p>
                  </li>
                ))}
              </ol>
            </div>

            <div className="mt-10 glass-soft rounded-2xl p-5 sm:p-6">
              <h2 className="text-sm font-semibold text-ink">How pricing works</h2>
              <p className="mt-2 max-w-2xl text-[0.85rem] leading-relaxed text-muted">
                We do not display fixed prices because the right fee depends on scope, complexity, timeline
                and the level of support you need. After a short conversation you receive a written proposal
                covering deliverables, assumptions, timeline and fee. There is no obligation to proceed.
              </p>
            </div>

            <div className="mt-10 border-t border-line pt-8">
              <h2 className="font-display text-[2rem] leading-tight text-ink sm:text-[2.3rem]">
                Related services
              </h2>
              <div className="mt-5 grid gap-4 sm:grid-cols-2">
                {related.map((item) => (
                  <ServiceCard key={item.slug} service={item} />
                ))}
              </div>
            </div>
          </div>

          <aside className="lg:sticky lg:top-28 lg:self-start">
            <div className="rounded-2xl glass-panel p-5 ">
              <p className="text-[0.625rem] font-semibold uppercase tracking-[0.18em] text-muted">
                At a glance
              </p>
              <dl className="mt-4 space-y-4 text-[0.8125rem]">
                <div>
                  <dt className="text-[0.625rem] uppercase tracking-[0.14em] text-muted">Discipline</dt>
                  <dd className="mt-1">
                    <Link to={`/services/${category.slug}`} className="font-medium text-ink hover:text-gold-deep">
                      {category.name}
                    </Link>
                  </dd>
                </div>
                {subcategory && (
                  <div>
                    <dt className="text-[0.625rem] uppercase tracking-[0.14em] text-muted">Subcategory</dt>
                    <dd className="mt-1 font-medium text-ink">{subcategory.name}</dd>
                  </div>
                )}
                <div>
                  <dt className="text-[0.625rem] uppercase tracking-[0.14em] text-muted">
                    Typical timeline
                  </dt>
                  <dd className="mt-1 font-medium text-ink">{service.timeline}</dd>
                </div>
                <div>
                  <dt className="text-[0.625rem] uppercase tracking-[0.14em] text-muted">Engagement</dt>
                  <dd className="mt-1 font-medium text-ink">
                    {isOngoing ? 'Ongoing support' : 'Project-based'}
                  </dd>
                </div>
                <div>
                  <dt className="text-[0.625rem] uppercase tracking-[0.14em] text-muted">Proposal</dt>
                  <dd className="mt-1 font-medium text-ink">Written, before work begins</dd>
                </div>
              </dl>

              <a href="#book" className={buttonStyles({ size: 'md', className: 'mt-5 w-full' })}>
                Book this service
                <ArrowRight className="size-4" aria-hidden="true" />
              </a>
              <div className="mt-2 grid grid-cols-3 gap-2">
                <a
                  href={whatsappLink(`Hello 100 Dollar Services — I would like to book ${service.name}.`)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={buttonStyles({ variant: 'outline', size: 'sm' })}
                >
                  <WhatsAppIcon className="size-3.5" />
                  WhatsApp
                </a>
                <a
                  href={telegramContactLink(`Hello 100 Dollar Services — I would like to discuss ${service.name}.`)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={buttonStyles({ variant: 'outline', size: 'sm' })}
                >
                  <Send className="size-3.5" aria-hidden="true" />
                  Telegram
                </a>
                <a
                  href={mailtoLink(enquirySubject(service.name), emailBody)}
                  className={buttonStyles({ variant: 'outline', size: 'sm' })}
                >
                  <Mail className="size-3.5" aria-hidden="true" />
                  Email
                </a>
              </div>
              <p className="mt-3 text-[0.65rem] leading-relaxed text-muted">
                Timelines are indicative and confirmed after scoping. No fixed prices are displayed.
              </p>
            </div>

            <Link
              to={`/services/${category.slug}`}
              className="mt-4 inline-flex items-center gap-1.5 px-1 text-xs font-semibold text-muted transition-colors hover:text-ink"
            >
              <ArrowUpRight className="size-3.5" aria-hidden="true" />
              Back to {category.name}
            </Link>
          </aside>
        </div>
      </section>

      <BookingForm service={service} categoryName={category.name} />
    </>
  )
}
