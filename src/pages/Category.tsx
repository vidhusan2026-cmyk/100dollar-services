import { Link, useParams } from 'react-router-dom'
import { ArrowRight, ArrowUpRight } from 'lucide-react'
import { Seo, breadcrumbJsonLd } from '../components/Seo'
import { PageHeader } from '../components/PageHeader'
import { ServiceCard } from '../components/ServiceCard'
import { ContactCta } from '../components/ContactCta'
import NotFound from './NotFound'
import {
  categories,
  getCategory,
  getServicesByCategory,
  getSubcategoryServices,
} from '../data/services'
import { categoryIcons } from '../lib/icons'
import { site } from '../config/site'
import { buttonStyles } from '../components/ui/buttonStyles'

export default function Category() {
  const { categorySlug = '' } = useParams()
  const category = getCategory(categorySlug)

  if (!category) {
    return <NotFound />
  }

  const categoryServices = getServicesByCategory(category.slug)
  const Icon = categoryIcons[category.icon]
  const otherCategories = categories.filter((item) => item.slug !== category.slug)

  const jsonLd = [
    breadcrumbJsonLd([
      { label: 'Home', to: '/' },
      { label: 'Services', to: '/services' },
      { label: category.name },
    ]),
    {
      '@context': 'https://schema.org',
      '@type': 'CollectionPage',
      name: `${category.name} Services`,
      description: category.description,
      url: `${site.url}/services/${category.slug}`,
      mainEntity: {
        '@type': 'ItemList',
        itemListElement: categoryServices.map((service, index) => ({
          '@type': 'ListItem',
          position: index + 1,
          name: service.name,
          url: `${site.url}/services/${service.category}/${service.slug}`,
        })),
      },
    },
  ]

  return (
    <>
      <Seo
        title={`${category.name} Services | 100 Dollar Services`}
        description={`${category.description} Explore ${categoryServices.length} ${category.name.toLowerCase()} services, scoped individually and delivered by an online-first team.`}
        path={`/services/${category.slug}`}
        jsonLd={jsonLd}
      />

      <PageHeader
        eyebrow="Discipline"
        title={category.name}
        description={category.description}
        crumbs={[
          { label: 'Home', to: '/' },
          { label: 'Services', to: '/services' },
          { label: category.name },
        ]}
      >
        <div className="mt-7 flex flex-wrap items-center gap-2 text-[0.6875rem] text-muted">
          <span className="inline-flex items-center gap-1.5 glass-chip rounded-full px-3 py-1.5">
            <Icon className="size-3.5 text-gold-deep" aria-hidden="true" />
            {categoryServices.length} services
          </span>
          <span className="glass-chip rounded-full px-3 py-1.5">
            {category.subcategories.length} subcategories
          </span>
          <span className="glass-chip rounded-full px-3 py-1.5">
            Scoped individually
          </span>
        </div>
      </PageHeader>

      <section className="shell py-10 sm:py-14">
        <div className="grid gap-10 lg:grid-cols-[15rem_minmax(0,1fr)] lg:gap-14">
          <aside className="hidden lg:block">
            <div className="sticky top-28">
              <p className="text-[0.625rem] font-semibold uppercase tracking-[0.18em] text-muted">
                In this discipline
              </p>
              <nav aria-label={`${category.name} subcategories`} className="mt-3 space-y-0.5">
                <a
                  href="#all-services"
                  className="flex items-center justify-between rounded-lg px-3 py-2 text-[0.8125rem] font-semibold text-ink transition-colors hover:bg-white/60"
                >
                  All services
                  <span className="text-[0.625rem] text-muted">{categoryServices.length}</span>
                </a>
                {category.subcategories.map((subcategory) => (
                  <a
                    key={subcategory.slug}
                    href={`#${subcategory.slug}`}
                    className="flex items-center justify-between rounded-lg px-3 py-2 text-[0.8125rem] text-muted transition-colors hover:bg-white/60 hover:text-ink"
                  >
                    {subcategory.name}
                    <span className="text-[0.625rem] text-muted">
                      {getSubcategoryServices(category.slug, subcategory.slug).length}
                    </span>
                  </a>
                ))}
              </nav>

              <div className="mt-7 border-t border-line pt-5">
                <p className="text-[0.625rem] font-semibold uppercase tracking-[0.18em] text-muted">
                  Other disciplines
                </p>
                <nav aria-label="Other service categories" className="mt-3 space-y-0.5">
                  {otherCategories.map((item) => (
                    <Link
                      key={item.slug}
                      to={`/services/${item.slug}`}
                      className="group flex items-center justify-between rounded-lg px-3 py-2 text-[0.8125rem] text-muted transition-colors hover:bg-white/60 hover:text-ink"
                    >
                      {item.name}
                      <ArrowUpRight
                        className="size-3 text-muted transition-transform group-hover:-translate-y-0.5 group-hover:text-gold-deep"
                        aria-hidden="true"
                      />
                    </Link>
                  ))}
                </nav>
              </div>
            </div>
          </aside>

          <div className="min-w-0">
            <div className="hide-scrollbar -mx-5 flex gap-1.5 overflow-x-auto px-5 pb-1 lg:hidden">
              <a
                href="#all-services"
                className="shrink-0 rounded-full border border-ink bg-ink px-3 py-1.5 text-xs font-medium text-paper"
              >
                All services
              </a>
              {category.subcategories.map((subcategory) => (
                <a
                  key={subcategory.slug}
                  href={`#${subcategory.slug}`}
                  className="shrink-0 glass-chip rounded-full px-3 py-1.5 text-xs font-medium text-muted"
                >
                  {subcategory.name}
                </a>
              ))}
            </div>

            <div id="all-services" className="scroll-mt-28">
              {category.subcategories.map((subcategory, index) => {
                const subcategoryServices = getSubcategoryServices(category.slug, subcategory.slug)
                return (
                  <section
                    key={subcategory.slug}
                    id={subcategory.slug}
                    className={
                      index === 0
                        ? 'scroll-mt-28'
                        : 'mt-10 scroll-mt-28 border-t border-line pt-10'
                    }
                  >
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <h2 className="font-display text-[1.9rem] leading-tight text-ink sm:text-[2.15rem]">
                        {subcategory.name}
                      </h2>
                      <span className="text-[0.6875rem] uppercase tracking-[0.15em] text-muted">
                        {subcategoryServices.length}{' '}
                        {subcategoryServices.length === 1 ? 'service' : 'services'}
                      </span>
                    </div>
                    <p className="mt-1.5 max-w-2xl text-[0.875rem] leading-relaxed text-muted">
                      {subcategory.description}
                    </p>
                    <div className="mt-5 grid gap-4 sm:grid-cols-2">
                      {subcategoryServices.map((service) => (
                        <ServiceCard key={service.slug} service={service} />
                      ))}
                    </div>
                  </section>
                )
              })}
            </div>

            <div className="mt-12 rounded-2xl glass-panel p-6 sm:flex sm:items-center sm:justify-between sm:gap-6">
              <div>
                <h2 className="font-display text-2xl leading-tight text-ink">Need a combination?</h2>
                <p className="mt-1.5 max-w-lg text-sm leading-relaxed text-muted">
                  Many projects span two or three services. Tell us the outcome and we will suggest a
                  sensible combination and sequence.
                </p>
              </div>
              <div className="mt-4 flex shrink-0 flex-wrap gap-2 sm:mt-0">
                <Link to="/contact#enquiry" className={buttonStyles({ size: 'sm' })}>
                  Start an enquiry
                  <ArrowRight className="size-3.5" aria-hidden="true" />
                </Link>
                <Link to="/services" className={buttonStyles({ variant: 'outline', size: 'sm' })}>
                  All services
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      <ContactCta
        title={`Have a ${category.name.toLowerCase()} project in mind?`}
        description="Share the goal, the deadline and anything already in place. We will reply with a few useful questions and a clear next step."
      />
    </>
  )
}
