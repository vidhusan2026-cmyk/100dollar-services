import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, Info, ShieldCheck } from 'lucide-react'
import { Seo, breadcrumbJsonLd } from '../components/Seo'
import { PageHeader } from '../components/PageHeader'
import { PortfolioCard } from '../components/PortfolioCard'
import { ContactCta } from '../components/ContactCta'
import { portfolioFilters, portfolioProjects } from '../data/portfolio'
import { buttonStyles } from '../components/ui/buttonStyles'
import { cn } from '../lib/utils'
import { site } from '../config/site'

export default function Portfolio() {
  const [filter, setFilter] = useState('All')

  const filtered = useMemo(
    () =>
      filter === 'All'
        ? portfolioProjects
        : portfolioProjects.filter((project) => project.category === filter),
    [filter],
  )

  const jsonLd = [
    breadcrumbJsonLd([
      { label: 'Home', to: '/' },
      { label: 'Portfolio' },
    ]),
    {
      '@context': 'https://schema.org',
      '@type': 'CollectionPage',
      name: 'Portfolio & Sample Work',
      description:
        'Self-initiated demo concepts from 100 Dollar Services, clearly labelled. Real client work is added only with permission.',
      url: `${site.url}/portfolio`,
      mainEntity: {
        '@type': 'ItemList',
        itemListElement: portfolioProjects.map((project, index) => ({
          '@type': 'ListItem',
          position: index + 1,
          item: {
            '@type': 'CreativeWork',
            name: project.title,
            description: project.summary,
            creator: { '@type': 'Organization', name: site.name },
          },
        })),
      },
    },
  ]

  return (
    <>
      <Seo
        title="Portfolio & Sample Work | 100 Dollar Services"
        description="An honest, growing portfolio from 100 Dollar Services. Current pieces are clearly labelled self-initiated demo concepts — no invented clients, partnerships or testimonials."
        path="/portfolio"
        jsonLd={jsonLd}
      />

      <PageHeader
        eyebrow="Portfolio"
        title={
          <>
            Work in progress,
            <br className="hidden sm:block" /> shown honestly.
          </>
        }
        description="A small collection of self-initiated design and build concepts. Each one is clearly labelled. Real client work will be added as it is completed and approved."
        crumbs={[{ label: 'Home', to: '/' }, { label: 'Portfolio' }]}
      >
        <div className="mt-7 flex flex-wrap gap-2 text-[0.6875rem] text-muted">
          <span className="glass-chip rounded-full px-3 py-1.5">
            {portfolioProjects.length} sample concepts
          </span>
          <span className="glass-chip rounded-full px-3 py-1.5">
            No invented client names
          </span>
          <span className="glass-chip rounded-full px-3 py-1.5">
            Updated as real work is approved
          </span>
        </div>
      </PageHeader>

      <section className="shell py-10 sm:py-14">
        <div className="glass-panel flex gap-3 rounded-2xl p-4 sm:p-5">
          <Info className="mt-0.5 size-4 shrink-0 text-gold-deep" aria-hidden="true" />
          <p className="max-w-4xl text-[0.8125rem] leading-relaxed text-muted">
            <span className="font-semibold text-ink">An honest portfolio.</span> Every piece below is a
            self-initiated demo concept, not a client engagement. We do not invent client names, company
            partnerships, reviews or testimonials. When real work is published, it will carry accurate
            context and only be shown with the client’s permission.
          </p>
        </div>

        <div className="mt-8 flex flex-wrap items-center gap-1.5" role="group" aria-label="Filter portfolio by category">
          {portfolioFilters.map((item) => (
            <button
              key={item}
              type="button"
              onClick={() => setFilter(item)}
              aria-pressed={filter === item}
              className={cn(
                'rounded-full border px-3 py-1.5 text-xs font-medium transition-colors',
                filter === item
                  ? 'border-white/10 bg-[linear-gradient(180deg,#333a45,#20242c)] text-paper shadow-[inset_0_1px_0_rgba(255,255,255,0.18),0_8px_18px_-12px_rgba(32,36,44,0.6)]'
                  : 'border-white/75 bg-white/50 text-muted hover:border-white hover:bg-white/70 hover:text-ink',
              )}
            >
              {item}
            </button>
          ))}
        </div>

        <p className="mt-5 text-[0.8125rem] text-muted" aria-live="polite">
          Showing <span className="font-semibold text-ink">{filtered.length}</span> of{' '}
          {portfolioProjects.length} concepts
          {filter !== 'All' && <> in {filter}</>}
        </p>

        <h2 className="sr-only">Sample concepts</h2>

        <div className="mt-5 grid gap-4 sm:grid-cols-2">
          {filtered.map((project) => (
            <PortfolioCard key={project.slug} project={project} />
          ))}

          <div className="flex min-h-[18rem] flex-col items-center justify-center rounded-2xl border border-dashed border-line-strong bg-paper-deep/25 p-8 text-center">
            <span className="grid size-11 place-items-center glass-chip rounded-full text-gold-deep">
              <ShieldCheck className="size-5" aria-hidden="true" />
            </span>
            <h2 className="mt-4 font-display text-2xl leading-tight text-ink">Real work will live here.</h2>
            <p className="mt-2 max-w-sm text-[0.8125rem] leading-relaxed text-muted">
              Completed client projects are added only after approval. If you would like to be one of the
              first, we would be glad to talk.
            </p>
            <Link to="/contact#enquiry" className={buttonStyles({ size: 'sm', className: 'mt-4' })}>
              Start a conversation
              <ArrowRight className="size-3.5" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      <section className="section-band py-16 sm:py-20">
        <div className="shell grid gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
          <div>
            <p className="eyebrow">Our approach to proof</p>
            <h2 className="display-title mt-4 text-[2.2rem] leading-[1.03] sm:text-[2.9rem]">
              No borrowed credibility.
            </h2>
            <p className="mt-4 max-w-md text-[0.9rem] leading-relaxed text-muted">
              An honest portfolio is more useful than a polished fiction. These are the rules we use when
              publishing work.
            </p>
          </div>
          <div className="grid gap-5 sm:grid-cols-3">
            {[
              {
                title: 'Permission first',
                text: 'Client work is published only after approval. We never imply a partnership that does not exist.',
              },
              {
                title: 'Accurate context',
                text: 'Each case study will state what we actually did, what the client brought and what changed.',
              },
              {
                title: 'No invented proof',
                text: 'No fake logos, reviews or testimonials. Demo concepts stay clearly labelled as demos.',
              },
            ].map((item) => (
              <div key={item.title} className="border-t border-line-strong pt-4">
                <h3 className="text-sm font-semibold text-ink">{item.title}</h3>
                <p className="mt-2 text-[0.8125rem] leading-relaxed text-muted">{item.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <div className="pt-16 sm:pt-20">
        <ContactCta
          title="Your project could be the next one here."
          description="Tell us what you are building. If it is a good fit, we will scope it clearly and add the finished work to this page — with your permission, of course."
        />
      </div>
    </>
  )
}
