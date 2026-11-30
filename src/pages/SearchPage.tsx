import { Link, useSearchParams } from 'react-router-dom'
import { ArrowRight, ArrowUpRight, Search, X } from 'lucide-react'
import { Seo } from '../components/Seo'
import { PageHeader } from '../components/PageHeader'
import { ServiceCard } from '../components/ServiceCard'
import { categories, searchServices } from '../data/services'
import { categoryIcons } from '../lib/icons'
import { buttonStyles } from '../components/ui/buttonStyles'

const popularSearches = ['website', 'logo', 'SEO', 'video', 'copywriting', 'dashboard']

export default function SearchPage() {
  const [searchParams, setSearchParams] = useSearchParams()
  const query = searchParams.get('q') ?? ''
  const term = query.trim()
  const results = term ? searchServices(term) : []

  const categoryMatches = term
    ? categories.filter((category) =>
        `${category.name} ${category.tagline} ${category.description}`.toLowerCase().includes(term.toLowerCase()),
      )
    : []

  const setQuery = (value: string) => {
    const next = new URLSearchParams(searchParams)
    if (value) {
      next.set('q', value)
    } else {
      next.delete('q')
    }
    setSearchParams(next, { replace: true })
  }

  return (
    <>
      <Seo
        title="Search Services | 100 Dollar Services"
        description="Search the 100 Dollar Services catalogue by service name, category or keyword."
        path="/search"
        noindex
      />

      <PageHeader
        eyebrow="Search"
        title="Search all services."
        description="Look across 30 services by name, category or keyword. Results update as you type."
        crumbs={[{ label: 'Home', to: '/' }, { label: 'Search' }]}
      >
        <div className="relative mt-6 max-w-2xl">
          <label htmlFor="search-page-input" className="sr-only">
            Search all services
          </label>
          <Search
            className="pointer-events-none absolute left-4 top-1/2 size-4 -translate-y-1/2 text-muted"
            aria-hidden="true"
          />
          <input
            id="search-page-input"
            type="text"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Try “website”, “logo”, “SEO” or “video”"
            className="field bg-paper-light pl-11 pr-11"
            autoComplete="off"
            autoFocus
          />
          {query && (
            <button
              type="button"
              onClick={() => setQuery('')}
              className="absolute right-2.5 top-1/2 grid size-7 -translate-y-1/2 place-items-center rounded-full text-muted transition-colors hover:bg-white/70 hover:text-ink"
              aria-label="Clear search"
            >
              <X className="size-3.5" aria-hidden="true" />
            </button>
          )}
        </div>
      </PageHeader>

      <section className="shell py-10 sm:py-14">
        {!term ? (
          <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
            <div>
              <p className="eyebrow">Start here</p>
              <h2 className="display-title mt-4 text-[2.1rem] leading-tight sm:text-[2.6rem]">
                Search, or browse by discipline.
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-muted">
                The catalogue covers six connected disciplines. Use the search field above, or start with a
                category.
              </p>
              <div className="mt-6">
                <p className="text-[0.625rem] font-semibold uppercase tracking-[0.16em] text-muted">
                  Popular searches
                </p>
                <div className="mt-2 flex flex-wrap gap-1.5">
                  {popularSearches.map((item) => (
                    <button
                      key={item}
                      type="button"
                      onClick={() => setQuery(item)}
                      className="glass-chip rounded-full px-3 py-1.5 text-xs text-muted transition-colors hover:border-line-strong hover:text-ink"
                    >
                      {item}
                    </button>
                  ))}
                </div>
              </div>
            </div>
            <div className="grid gap-2 sm:grid-cols-2">
              {categories.map((category) => {
                const Icon = categoryIcons[category.icon]
                return (
                  <Link
                    key={category.slug}
                    to={`/services/${category.slug}`}
                    className="group flex items-start gap-3 rounded-xl glass-panel p-4 transition-colors hover:border-line-strong"
                  >
                    <span className="grid size-8 shrink-0 place-items-center rounded-lg border border-line text-gold-deep">
                      <Icon className="size-3.5" aria-hidden="true" />
                    </span>
                    <span>
                      <span className="block text-[0.8125rem] font-semibold text-ink">{category.name}</span>
                      <span className="mt-0.5 block text-xs leading-snug text-muted">{category.tagline}</span>
                    </span>
                    <ArrowUpRight
                      className="ml-auto size-3.5 shrink-0 text-muted transition-transform group-hover:-translate-y-0.5 group-hover:text-gold-deep"
                      aria-hidden="true"
                    />
                  </Link>
                )
              })}
            </div>
          </div>
        ) : (
          <div>
            <h2 className="sr-only">Search results</h2>

            <p className="text-[0.8125rem] text-muted" aria-live="polite">
              {results.length} {results.length === 1 ? 'service' : 'services'} found for{' '}
              <span className="font-semibold text-ink">“{query}”</span>
              {categoryMatches.length > 0 && <> · {categoryMatches.length} matching categories</>}
            </p>

            {categoryMatches.length > 0 && (
              <div className="mt-4 flex flex-wrap gap-2">
                {categoryMatches.map((category) => (
                  <Link
                    key={category.slug}
                    to={`/services/${category.slug}`}
                    className="inline-flex items-center gap-1.5 glass-chip rounded-full px-3 py-1.5 text-xs font-medium text-ink transition-colors hover:border-line-strong"
                  >
                    {category.name}
                    <ArrowRight className="size-3" aria-hidden="true" />
                  </Link>
                ))}
              </div>
            )}

            {results.length > 0 ? (
              <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {results.map((service) => (
                  <ServiceCard key={service.slug} service={service} />
                ))}
              </div>
            ) : (
              <div className="mt-6 rounded-2xl border border-dashed border-line-strong bg-paper-light px-6 py-14 text-center">
                <span className="mx-auto grid size-12 place-items-center rounded-full bg-paper-deep text-muted">
                  <Search className="size-5" aria-hidden="true" />
                </span>
                <h2 className="mt-4 font-display text-2xl text-ink">No services match “{query}”.</h2>
                <p className="mx-auto mt-2 max-w-md text-sm leading-relaxed text-muted">
                  Try a broader term such as “website”, “design” or “video”, or browse the full catalogue.
                </p>
                <div className="mt-5 flex flex-wrap justify-center gap-2">
                  <Link to="/services" className={buttonStyles({ size: 'sm' })}>
                    Browse all services
                  </Link>
                  <Link to="/contact#enquiry" className={buttonStyles({ variant: 'outline', size: 'sm' })}>
                    Ask us directly
                  </Link>
                </div>
              </div>
            )}

            {results.length > 0 && (
              <div className="mt-8 flex flex-wrap items-center justify-between gap-3 border-t border-line pt-5">
                <p className="text-xs text-muted">Looking for something more specific?</p>
                <Link
                  to="/contact#enquiry"
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-gold-deep hover:text-ink"
                >
                  Tell us what you need
                  <ArrowRight className="size-3.5" aria-hidden="true" />
                </Link>
              </div>
            )}
          </div>
        )}
      </section>
    </>
  )
}
