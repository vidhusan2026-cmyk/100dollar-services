import { Link } from 'react-router-dom'
import { ArrowLeft, ArrowRight, Compass, Search } from 'lucide-react'
import { Seo } from '../components/Seo'
import { buttonStyles } from '../components/ui/buttonStyles'
import { categories } from '../data/services'
import { categoryIcons } from '../lib/icons'

export default function NotFound() {
  return (
    <>
      <Seo
        title="Page Not Found | 100 Dollar Services"
        description="The page you were looking for could not be found. Browse the service catalogue or contact 100 Dollar Services."
        path="/404"
        noindex
      />

      <section className="grain relative overflow-hidden border-b border-line">
        <div className="shell py-16 sm:py-24">
          <div className="max-w-3xl">
            <p className="eyebrow">Page not found</p>
            <p className="mt-6 font-display text-[6rem] leading-none text-gold-deep sm:text-[9rem]">404</p>
            <h1 className="display-title mt-2 text-[2.7rem] leading-[0.98] sm:text-[4rem]">
              This page has moved on.
            </h1>
            <p className="mt-5 max-w-xl text-[0.975rem] leading-relaxed text-muted">
              The link may be out of date, or the page may have been renamed. The service catalogue is a
              good place to pick up the trail.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link to="/services" className={buttonStyles({ size: 'lg' })}>
                Browse services
                <ArrowRight className="size-4" aria-hidden="true" />
              </Link>
              <Link to="/" className={buttonStyles({ variant: 'outline', size: 'lg' })}>
                <ArrowLeft className="size-4" aria-hidden="true" />
                Back home
              </Link>
              <Link to="/search" className={buttonStyles({ variant: 'ghost', size: 'lg' })}>
                <Search className="size-4" aria-hidden="true" />
                Search
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="shell py-14 sm:py-20">
        <div className="flex items-center gap-2">
          <Compass className="size-4 text-gold-deep" aria-hidden="true" />
          <p className="text-[0.625rem] font-semibold uppercase tracking-[0.18em] text-muted">
            Or start with a discipline
          </p>
        </div>
        <div className="mt-4 grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
          {categories.map((category) => {
            const Icon = categoryIcons[category.icon]
            return (
              <Link
                key={category.slug}
                to={`/services/${category.slug}`}
                className="group flex items-center gap-3 rounded-xl glass-panel p-4 transition-colors hover:border-line-strong"
              >
                <span className="grid size-8 shrink-0 place-items-center rounded-lg border border-line text-gold-deep">
                  <Icon className="size-3.5" aria-hidden="true" />
                </span>
                <span className="text-[0.8125rem] font-semibold text-ink">{category.name}</span>
                <ArrowRight
                  className="ml-auto size-3.5 text-muted transition-transform group-hover:translate-x-0.5 group-hover:text-gold-deep"
                  aria-hidden="true"
                />
              </Link>
            )
          })}
        </div>
      </section>
    </>
  )
}
