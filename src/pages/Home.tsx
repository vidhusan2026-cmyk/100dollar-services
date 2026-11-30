import { Link } from 'react-router-dom'
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  ShieldCheck,
  Sparkles,
  Users,
} from 'lucide-react'
import { Seo } from '../components/Seo'
import { SectionHeading } from '../components/ui/SectionHeading'
import { buttonStyles } from '../components/ui/buttonStyles'
import { Accordion } from '../components/ui/Accordion'
import { ServiceCard } from '../components/ServiceCard'
import { PortfolioCard } from '../components/PortfolioCard'
import { ContactCta } from '../components/ContactCta'
import { categories, countServicesInCategory, getFeaturedServices } from '../data/services'
import { categoryIcons } from '../lib/icons'
import { processSteps, principles } from '../data/process'
import { portfolioProjects } from '../data/portfolio'
import { faqs, homeFaqIds } from '../data/faqs'
import { site } from '../config/site'

const marqueeItems = [
  'Websites',
  'Brand identity',
  'SEO',
  'Copywriting',
  'Video editing',
  'Web apps',
  'Social media',
  'Email marketing',
  'UI/UX design',
  'Podcasts',
  'Analytics',
  'Business support',
]

const homeFaqs = homeFaqIds.flatMap((id) => {
  const faq = faqs.find((item) => item.id === id)
  return faq ? [faq] : []
})

export default function Home() {
  const featured = getFeaturedServices(6)

  const jsonLd = [
    {
      '@context': 'https://schema.org',
      '@type': 'WebSite',
      name: site.name,
      url: site.url,
      description: site.description,
      potentialAction: {
        '@type': 'SearchAction',
        target: `${site.url}/search?q={search_term_string}`,
        'query-input': 'required name=search_term_string',
      },
    },
    {
      '@context': 'https://schema.org',
      '@type': 'ProfessionalService',
      name: site.name,
      url: site.url,
      email: site.email,
      description: site.description,
      areaServed: 'Worldwide',
      serviceType: categories.map((category) => category.name),
    },
  ]

  return (
    <>
      <Seo
        title="100 Dollar Services | Digital Services, Done Properly"
        description="100 Dollar Services is an emerging online-first digital services company. Explore 30 services across web development, design, marketing, content, video and business support."
        path="/"
        jsonLd={jsonLd}
      />

      <section className="grain relative overflow-hidden border-b border-line">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-[34rem]"
          style={{
            background:
              'radial-gradient(58% 62% at 80% 4%, rgba(220,235,250,0.9), transparent 68%), radial-gradient(42% 48% at 12% 0%, rgba(255,255,255,0.95), transparent 70%), radial-gradient(40% 40% at 55% 100%, rgba(229,232,237,0.75), transparent 72%)',
          }}
        />
        <div className="shell relative grid gap-12 py-12 sm:py-16 lg:grid-cols-[1.05fr_0.95fr] lg:items-center lg:gap-12 lg:py-20">
          <div className="animate-rise">
            <p className="eyebrow">Emerging digital services company</p>
            <h1 className="display-title mt-5 text-[3rem] leading-[0.95] sm:text-[4.25rem] lg:text-[5.15rem]">
              Digital services,
              <br />
              <span className="text-ice-gradient">done properly.</span>
            </h1>
            <p className="mt-6 max-w-xl text-[1rem] leading-relaxed text-muted sm:text-[1.05rem]">
              100 Dollar Services is an emerging, online-first digital services company. We bring web
              development, design, marketing, content, video and business support into one clear,
              accountable team.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link to="/services" className={buttonStyles({ size: 'lg' })}>
                Explore services
                <ArrowRight className="size-4" aria-hidden="true" />
              </Link>
              <Link to="/contact#enquiry" className={buttonStyles({ variant: 'outline', size: 'lg' })}>
                Start an enquiry
              </Link>
            </div>
            <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-2 text-xs text-muted">
              {['6 disciplines', '30 services', 'Team of ~30'].map((item) => (
                <span key={item} className="inline-flex items-center gap-1.5">
                  <Check className="size-3.5 text-gold-deep" aria-hidden="true" />
                  {item}
                </span>
              ))}
            </div>
          </div>

          <div className="relative mx-auto w-full max-w-md pb-7 lg:max-w-[30rem]">
            <div className="glass-dark relative overflow-hidden rounded-[2rem] p-7 text-paper sm:p-8">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -right-20 -top-24 size-64 rounded-full bg-[#dcebfa]/20 blur-3xl"
              />
              <div className="flex items-center justify-between">
                <span className="inline-flex items-center gap-2 text-[0.6rem] uppercase tracking-[0.2em] text-paper/70">
                  <span className="size-1.5 rounded-full bg-gold shadow-[0_0_0_3px_rgba(207,226,245,0.16)]" aria-hidden="true" />
                  Capability board
                </span>
                <span className="font-display text-2xl font-semibold text-gold-soft">100</span>
              </div>
              <p className="mt-8 font-display text-[2.6rem] leading-[0.95] sm:text-[3rem]">
                Six disciplines.
                <br />
                <span className="text-gold-soft">One team.</span>
              </p>
              <div className="mt-7 grid grid-cols-2 gap-x-5 gap-y-4">
                {categories.map((category, index) => (
                  <div key={category.slug} className="border-t border-paper/10 pt-2.5">
                    <span className="text-[0.55rem] uppercase tracking-[0.16em] text-paper/65">
                      0{index + 1}
                    </span>
                    <span className="mt-1 block text-[0.76rem] font-medium leading-tight text-paper/80">
                      {category.name}
                    </span>
                    <span className="mt-0.5 block text-[0.625rem] text-paper/65">
                      {countServicesInCategory(category.slug)} services
                    </span>
                  </div>
                ))}
              </div>
              <div className="mt-8 flex items-center justify-between border-t border-paper/10 pt-4 text-[0.625rem] text-paper/65">
                <span>Clear scope</span>
                <span>Senior attention</span>
                <span>Async-first</span>
              </div>
            </div>

            <div className="glass-panel absolute -bottom-1 left-3 z-10 w-44 rotate-[-4deg] rounded-xl p-4 sm:-left-6 sm:w-48">
              <p className="text-[0.55rem] uppercase tracking-[0.18em] text-gold-deep">Being built around</p>
              <p className="mt-1 font-display text-[1.8rem] leading-none text-ink">~30 people</p>
              <p className="mt-1 text-[0.65rem] leading-snug text-muted">Across six disciplines.</p>
            </div>
            <div className="glass-chip absolute -top-3 right-4 z-10 rounded-full px-3.5 py-1.5 text-[0.65rem] font-semibold text-ink">
              Online-first
            </div>
          </div>
        </div>
      </section>

      <div className="section-band overflow-hidden py-4" aria-hidden="true">
        <div className="animate-marquee flex w-max">
          {[0, 1].map((copy) => (
            <div key={copy} className="flex items-center gap-7 pr-7">
              {marqueeItems.map((item) => (
                <span key={`${copy}-${item}`} className="flex items-center gap-7">
                  <span className="whitespace-nowrap text-[0.6875rem] font-semibold uppercase tracking-[0.2em] text-muted">
                    {item}
                  </span>
                  <Sparkles className="size-3 text-gold/70" />
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>

      <section className="shell py-16 sm:py-20 lg:py-24">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <SectionHeading
            eyebrow="What we do"
            title={
              <>
                Thirty ways to move
                <br className="hidden sm:block" /> the work forward.
              </>
            }
            description="Six connected disciplines, each with a focused set of services. Start with one, or combine a few into a single scoped project."
          />
          <Link
            to="/services"
            className="inline-flex shrink-0 items-center gap-1.5 text-sm font-semibold text-ink transition-colors hover:text-gold-deep"
          >
            All services
            <ArrowUpRight className="size-4" aria-hidden="true" />
          </Link>
        </div>

        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {categories.map((category, index) => {
            const Icon = categoryIcons[category.icon]
            return (
              <Link
                key={category.slug}
                to={`/services/${category.slug}`}
                className="glass-panel card-hover group flex flex-col rounded-2xl p-6"
              >
                <div className="flex items-start justify-between">
                  <span className="glass-chip grid size-11 place-items-center rounded-xl text-gold-deep">
                    <Icon className="size-[1.15rem]" aria-hidden="true" />
                  </span>
                  <span className="text-[0.625rem] font-medium tracking-[0.16em] text-muted">
                    0{index + 1}
                  </span>
                </div>
                <h3 className="mt-7 font-display text-[1.7rem] leading-tight text-ink">{category.name}</h3>
                <p className="mt-2 flex-1 text-[0.875rem] leading-relaxed text-muted">{category.tagline}</p>
                <div className="mt-6 flex items-center justify-between border-t border-line pt-4 text-[0.6875rem]">
                  <span className="text-muted">{countServicesInCategory(category.slug)} services</span>
                  <span className="inline-flex items-center gap-1 font-semibold text-ink transition-colors group-hover:text-gold-deep">
                    Explore
                    <ArrowUpRight className="size-3.5" aria-hidden="true" />
                  </span>
                </div>
              </Link>
            )
          })}
        </div>
      </section>

      <section className="section-band py-16 sm:py-20 lg:py-24">
        <div className="shell">
          <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
            <SectionHeading
              eyebrow="Popular starting points"
              title="A few places to begin."
              description="Frequently requested services across the six disciplines. Every engagement is scoped individually."
            />
            <Link
              to="/services"
              className="inline-flex shrink-0 items-center gap-1.5 text-sm font-semibold text-ink transition-colors hover:text-gold-deep"
            >
              Browse all 30
              <ArrowUpRight className="size-4" aria-hidden="true" />
            </Link>
          </div>
          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {featured.map((service) => (
              <ServiceCard key={service.slug} service={service} />
            ))}
          </div>
        </div>
      </section>

      <section className="shell py-16 sm:py-20 lg:py-24">
        <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
          <div>
            <SectionHeading
              eyebrow="How it works"
              title="A calmer way to get things done."
              description="No pressure, no opaque process. Four clear steps from first message to handover."
            />
            <Link
              to="/about#how-we-work"
              className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-ink transition-colors hover:text-gold-deep"
            >
              How we work
              <ArrowRight className="size-4" aria-hidden="true" />
            </Link>
          </div>
          <div className="grid gap-x-8 gap-y-8 sm:grid-cols-2">
            {processSteps.map((step) => (
              <div key={step.number} className="border-t border-line-strong pt-4">
                <span className="font-display text-[2.2rem] leading-none text-gold-deep">{step.number}</span>
                <h3 className="mt-3 text-[0.9375rem] font-semibold text-ink">{step.title}</h3>
                <p className="mt-2 text-[0.85rem] leading-relaxed text-muted">{step.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section-band py-16 sm:py-20 lg:py-24">
        <div className="shell">
          <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
            <SectionHeading
              eyebrow="Portfolio"
              title="Work in progress, shown honestly."
              description="The pieces below are self-initiated demo concepts, clearly labelled as such. Real client work will be added only with permission."
            />
            <Link
              to="/portfolio"
              className="inline-flex shrink-0 items-center gap-1.5 text-sm font-semibold text-ink transition-colors hover:text-gold-deep"
            >
              See the portfolio
              <ArrowUpRight className="size-4" aria-hidden="true" />
            </Link>
          </div>
          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {portfolioProjects.slice(0, 3).map((project) => (
              <PortfolioCard key={project.slug} project={project} />
            ))}
          </div>
        </div>
      </section>

      <section className="shell py-16 sm:py-20 lg:py-24">
        <div className="grid items-center gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
          <div className="glass-panel relative overflow-hidden rounded-[1.75rem] p-8 sm:p-10">
            <div
              aria-hidden="true"
              className="absolute -right-16 -top-16 size-56 rounded-full border border-white/70 bg-[#dcebfa]/40 blur-2xl"
            />
            <p className="eyebrow">The team</p>
            <p className="mt-6 font-display text-[5.5rem] font-semibold leading-none tracking-[-0.05em] text-ink sm:text-[7rem]">~30</p>
            <p className="mt-2 max-w-xs text-sm leading-relaxed text-muted">
              people being brought together across six disciplines — design, engineering, growth, content,
              video and client operations.
            </p>
            <div className="mt-8 flex items-center gap-2 text-[0.65rem] uppercase tracking-[0.18em] text-muted">
              <Users className="size-3.5" aria-hidden="true" />
              No invented profiles
            </div>
          </div>
          <div>
            <SectionHeading
              eyebrow="About us"
              title="An emerging company, built deliberately."
              description="100 Dollar Services is being developed as an online-first digital services company. We are building the team, the systems and the standards together — without pretending to be further along than we are."
            />
            <p className="mt-5 max-w-xl text-[0.9rem] leading-relaxed text-muted">
              That means honest positioning, clearly labelled sample work, and team profiles published only
              with consent. What you can count on today is a clear scope, direct communication and work that
              is considered rather than rushed.
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <Link to="/about" className={buttonStyles({ variant: 'outline', size: 'md' })}>
                More about us
                <ArrowRight className="size-4" aria-hidden="true" />
              </Link>
              <Link
                to="/about#team"
                className="inline-flex items-center gap-1.5 px-1 py-2 text-sm font-semibold text-ink hover:text-gold-deep"
              >
                Our team structure
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="section-band py-16 sm:py-20 lg:py-24">
        <div className="shell">
          <SectionHeading
            eyebrow="What you can expect"
            title="Principles, not promises."
            description="A few commitments that shape how every engagement is run."
            align="center"
          />
          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {principles.map((principle, index) => (
              <div key={principle.title} className="glass-panel rounded-2xl p-5">
                <span className="grid size-8 place-items-center rounded-full bg-gold-soft text-gold-deep">
                  {index === 0 ? (
                    <ShieldCheck className="size-4" aria-hidden="true" />
                  ) : (
                    <Check className="size-4" aria-hidden="true" />
                  )}
                </span>
                <h3 className="mt-4 text-sm font-semibold text-ink">{principle.title}</h3>
                <p className="mt-2 text-[0.8125rem] leading-relaxed text-muted">{principle.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="shell py-16 sm:py-20 lg:py-24">
        <div className="grid gap-10 lg:grid-cols-[0.75fr_1.25fr] lg:gap-16">
          <div>
            <SectionHeading
              eyebrow="Questions"
              title="A few things worth knowing."
              description="Straight answers about scope, timelines and how we work. More detail is available on the FAQ page."
            />
            <Link
              to="/faq"
              className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-ink transition-colors hover:text-gold-deep"
            >
              All questions
              <ArrowRight className="size-4" aria-hidden="true" />
            </Link>
          </div>
          <Accordion items={homeFaqs} defaultOpenId={homeFaqs[0]?.id} />
        </div>
      </section>

      <ContactCta />
    </>
  )
}
