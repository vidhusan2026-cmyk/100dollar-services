import { useSearchParams } from 'react-router-dom'
import { Search, SearchX, X } from 'lucide-react'
import { Seo, breadcrumbJsonLd } from '../components/Seo'
import { PageHeader } from '../components/PageHeader'
import { ServiceCard } from '../components/ServiceCard'
import { ContactCta } from '../components/ContactCta'
import {
  categories,
  getCategory,
  searchServices,
  services,
} from '../data/services'
import { buttonStyles } from '../components/ui/buttonStyles'
import { cn } from '../lib/utils'

export default function Services() {
  const [searchParams, setSearchParams] = useSearchParams()
  const query = searchParams.get('q') ?? ''
  const categorySlug = searchParams.get('category') ?? ''
  const subcategorySlug = searchParams.get('sub') ?? ''

  const activeCategory = getCategory(categorySlug)
  const activeSubcategory = activeCategory?.subcategories.find(
    (subcategory) => subcategory.slug === subcategorySlug,
  )

  let results = query.trim() ? searchServices(query) : services
  if (activeCategory) {
    results = results.filter((service) => service.category === activeCategory.slug)
  }
  if (activeSubcategory) {
    results = results.filter((service) => service.subcategory === activeSubcategory.slug)
  }

  const subcategoryCount = categories.reduce((total, category) => total + category.subcategories.length, 0)
  const hasFilters = Boolean(query || categorySlug || subcategorySlug)

  const setParam = (key: string, value: string) => {
    const next = new URLSearchParams(searchParams)
    if (value) {
      next.set(key, value)
    } else {
      next.delete(key)
    }
    if (key === 'category') next.delete('sub')
    setSearchParams(next, { replace: true })
  }

  const clearFilters = () => setSearchParams(new URLSearchParams(), { replace: true })

  const jsonLd = [
    breadcrumbJsonLd([
      { label: 'Home', to: '/' },
      { label: 'Services' },
    ]),
    {
      '@context': 'https://schema.org',
      '@type': 'CollectionPage',
      name: 'Digital Services & Capabilities',
      description:
        'Browse 30 digital services across web development, design, marketing, content, video and business support.',
      url: 'https://100dollarservices.com/services',
      hasPart: services.map((service) => ({
        '@type': 'Service',
        name: service.name,
        url: `https://100dollarservices.com/services/${service.category}/${service.slug}`,
      })),
    },
  ]

  return (
    <>
      <Seo
        title="Digital Services & Capabilities | 100 Dollar Services"
        description="Browse 30 digital services across web development, design, marketing, content, video and business support. Search by name, filter by category and explore subcategories."
        path="/services"
        jsonLd={jsonLd}
      />

      <PageHeader
        eyebrow="Service catalogue"
        title={
          <>
            Find the right kind
            <br className="hidden sm:block" /> of help.
          </>
        }
        description="Search all 30 services, filter by discipline or narrow things down by subcategory. Every service is scoped individually — no fixed prices, no one-size-fits-all packages."
        crumbs={[{ label: 'Home', to: '/' }, { label: 'Services' }]}
      >
        <div className="mt-7 flex flex-wrap gap-2 text-[0.6875rem] text-muted">
          <span className="glass-chip rounded-full px-3 py-1.5">
            {services.length} services
          </span>
          <span className="glass-chip rounded-full px-3 py-1.5">
            {categories.length} disciplines
          </span>
          <span className="glass-chip rounded-full px-3 py-1.5">
            {subcategoryCount} subcategories
          </span>
        </div>
      </PageHeader>

      <section className="shell py-10 sm:py-12 lg:py-14">
        <div className="rounded-2xl glass-panel p-4 sm:p-5">
          <div className="relative">
            <label htmlFor="services-search" className="sr-only">
              Search all services by name, category or keyword
            </label>
            <Search
              className="pointer-events-none absolute left-4 top-1/2 size-4 -translate-y-1/2 text-muted"
              aria-hidden="true"
            />
            <input
              id="services-search"
              type="text"
              value={query}
              onChange={(event) => setParam('q', event.target.value)}
              placeholder="Search services — try “website”, “logo”, “SEO” or “video”"
              className="field pl-11 pr-11"
              autoComplete="off"
              aria-describedby="services-search-hint"
            />
            {query && (
              <button
                type="button"
                onClick={() => setParam('q', '')}
                className="absolute right-2.5 top-1/2 grid size-7 -translate-y-1/2 place-items-center rounded-full text-muted transition-colors hover:bg-white/70 hover:text-ink"
                aria-label="Clear search"
              >
                <X className="size-3.5" aria-hidden="true" />
              </button>
            )}
          </div>
          <p id="services-search-hint" className="mt-2 text-[0.6875rem] text-muted">
            Search by service name, category, subcategory or keyword.
          </p>

          <div className="mt-5 border-t border-line pt-4">
            <div className="flex items-center gap-3">
              <span className="shrink-0 text-[0.625rem] font-semibold uppercase tracking-[0.16em] text-muted">
                Category
              </span>
              <div className="hide-scrollbar -mx-1 flex gap-1.5 overflow-x-auto px-1 pb-0.5">
                <button
                  type="button"
                  onClick={() => setParam('category', '')}
                  aria-pressed={!activeCategory}
                  className={cn(
                    'shrink-0 rounded-full border px-3 py-1.5 text-xs font-medium transition-colors',
                    !activeCategory
                      ? 'border-white/10 bg-[linear-gradient(180deg,#333a45,#20242c)] text-paper shadow-[inset_0_1px_0_rgba(255,255,255,0.18),0_8px_18px_-12px_rgba(32,36,44,0.6)]'
                      : 'border-white/70 bg-white/45 text-muted hover:border-white hover:bg-white/70 hover:text-ink',
                  )}
                >
                  All
                </button>
                {categories.map((category) => (
                  <button
                    key={category.slug}
                    type="button"
                    onClick={() => setParam('category', category.slug)}
                    aria-pressed={activeCategory?.slug === category.slug}
                    className={cn(
                      'shrink-0 rounded-full border px-3 py-1.5 text-xs font-medium transition-colors',
                      activeCategory?.slug === category.slug
                        ? 'border-white/10 bg-[linear-gradient(180deg,#333a45,#20242c)] text-paper shadow-[inset_0_1px_0_rgba(255,255,255,0.18),0_8px_18px_-12px_rgba(32,36,44,0.6)]'
                        : 'border-white/70 bg-white/45 text-muted hover:border-white hover:bg-white/70 hover:text-ink',
                    )}
                  >
                    {category.name}
                  </button>
                ))}
              </div>
            </div>

            {activeCategory && (
              <div className="mt-3 flex items-start gap-3">
                <span className="mt-1.5 shrink-0 text-[0.625rem] font-semibold uppercase tracking-[0.16em] text-muted">
                  Subcategory
                </span>
                <div className="flex flex-wrap gap-1.5">
                  <button
                    type="button"
                    onClick={() => setParam('sub', '')}
                    aria-pressed={!activeSubcategory}
                    className={cn(
                      'rounded-full border px-2.5 py-1 text-[0.6875rem] font-medium transition-colors',
                      !activeSubcategory
                        ? 'border-gold-deep/40 bg-gold-soft text-ink'
                        : 'border-white/70 bg-white/45 text-muted hover:border-white hover:bg-white/70 hover:text-ink',
                    )}
                  >
                    All {activeCategory.name}
                  </button>
                  {activeCategory.subcategories.map((subcategory) => (
                    <button
                      key={subcategory.slug}
                      type="button"
                      onClick={() => setParam('sub', subcategory.slug)}
                      aria-pressed={activeSubcategory?.slug === subcategory.slug}
                      className={cn(
                        'rounded-full border px-2.5 py-1 text-[0.6875rem] font-medium transition-colors',
                        activeSubcategory?.slug === subcategory.slug
                          ? 'border-gold-deep/40 bg-gold-soft text-ink'
                          : 'border-white/70 bg-white/45 text-muted hover:border-white hover:bg-white/70 hover:text-ink',
                      )}
                    >
                      {subcategory.name}
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>

        <div className="mt-6 flex flex-wrap items-center justify-between gap-3">
          <p className="text-[0.8125rem] text-muted" aria-live="polite">
            Showing <span className="font-semibold text-ink">{results.length}</span> of {services.length} services
            {query && (
              <>
                {' '}
                for <span className="font-semibold text-ink">“{query}”</span>
              </>
            )}
            {activeSubcategory && <> in {activeSubcategory.name}</>}
            {activeCategory && !activeSubcategory && <> in {activeCategory.name}</>}
          </p>
          {hasFilters && (
            <button
              type="button"
              onClick={clearFilters}
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-gold-deep transition-colors hover:text-ink"
            >
              <X className="size-3.5" aria-hidden="true" />
              Clear all filters
            </button>
          )}
        </div>

        <h2 className="sr-only">Service results</h2>

        {results.length > 0 ? (
          <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {results.map((service) => (
              <ServiceCard key={service.slug} service={service} />
            ))}
          </div>
        ) : (
          <div
            role="status"
            className="mt-5 rounded-2xl border border-dashed border-line-strong bg-paper-light px-6 py-14 text-center"
          >
            <span className="mx-auto grid size-12 place-items-center rounded-full bg-paper-deep text-muted">
              <SearchX className="size-5" aria-hidden="true" />
            </span>
            <h2 className="mt-4 font-display text-2xl text-ink">No services match those filters.</h2>
            <p className="mx-auto mt-2 max-w-md text-sm leading-relaxed text-muted">
              Try a broader search term, choose a different category, or clear the filters to see the full
              catalogue.
            </p>
            <div className="mt-5 flex flex-wrap justify-center gap-2">
              <button type="button" onClick={clearFilters} className={buttonStyles({ size: 'sm' })}>
                Clear filters
              </button>
              <a
                href="mailto:vidhushan2026@gmail.com?subject=Service%20enquiry%20%E2%80%94%20100%20Dollar%20Services"
                className={buttonStyles({ variant: 'outline', size: 'sm' })}
              >
                Ask us directly
              </a>
            </div>
          </div>
        )}
      </section>

      <ContactCta
        title="Not sure which service fits?"
        description="Describe the outcome you need and we will suggest the smallest sensible scope — even if that means fewer services than you expected."
      />
    </>
  )
}
