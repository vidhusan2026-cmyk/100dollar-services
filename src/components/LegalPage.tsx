import type { ReactNode } from 'react'
import { Seo, breadcrumbJsonLd } from './Seo'
import { PageHeader } from './PageHeader'
import { site } from '../config/site'

export type LegalSection = {
  heading: string
  body: ReactNode[]
  bullets?: ReactNode[]
}

type LegalPageProps = {
  eyebrow: string
  title: string
  seoTitle: string
  description: string
  path: string
  updated: string
  intro: string
  sections: LegalSection[]
}

function slugify(value: string): string {
  return value
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '')
}

export function LegalPage({
  eyebrow,
  title,
  seoTitle,
  description,
  path,
  updated,
  intro,
  sections,
}: LegalPageProps) {
  return (
    <>
      <Seo
        title={seoTitle}
        description={description}
        path={path}
        jsonLd={breadcrumbJsonLd([
          { label: 'Home', to: '/' },
          { label: title },
        ])}
      />

      <PageHeader
        eyebrow={eyebrow}
        title={title}
        description={intro}
        crumbs={[{ label: 'Home', to: '/' }, { label: title }]}
      >
        <p className="mt-5 text-[0.6875rem] uppercase tracking-[0.16em] text-muted">Last updated: {updated}</p>
      </PageHeader>

      <section className="shell py-12 sm:py-16">
        <div className="grid gap-10 lg:grid-cols-[15rem_minmax(0,1fr)] lg:gap-14">
          <aside className="hidden lg:block">
            <div className="sticky top-28">
              <p className="text-[0.625rem] font-semibold uppercase tracking-[0.18em] text-muted">
                On this page
              </p>
              <nav aria-label="On this page" className="mt-3 space-y-0.5">
                {sections.map((section) => (
                  <a
                    key={section.heading}
                    href={`#${slugify(section.heading)}`}
                    className="block rounded-lg px-3 py-1.5 text-[0.8125rem] text-muted transition-colors hover:bg-white/60 hover:text-ink"
                  >
                    {section.heading}
                  </a>
                ))}
              </nav>
            </div>
          </aside>

          <div className="max-w-3xl">
            {sections.map((section, index) => (
              <section
                key={section.heading}
                id={slugify(section.heading)}
                className={
                  index === 0 ? 'scroll-mt-28' : 'mt-9 scroll-mt-28 border-t border-line pt-9'
                }
              >
                <h2 className="font-display text-[1.75rem] leading-tight text-ink sm:text-[2rem]">
                  {section.heading}
                </h2>
                <div className="mt-3 space-y-3 text-[0.9rem] leading-relaxed text-muted">
                  {section.body.map((paragraph, paragraphIndex) => (
                    <p key={paragraphIndex}>{paragraph}</p>
                  ))}
                </div>
                {section.bullets && (
                  <ul className="mt-4 space-y-2">
                    {section.bullets.map((bullet, bulletIndex) => (
                      <li key={bulletIndex} className="flex gap-2.5 text-[0.875rem] leading-relaxed text-muted">
                        <span className="mt-2 size-1 shrink-0 rounded-full bg-gold-deep" aria-hidden="true" />
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </section>
            ))}

            <div className="mt-10 rounded-2xl glass-panel p-5">
              <p className="text-sm font-semibold text-ink">Questions about this page?</p>
              <p className="mt-1.5 text-[0.85rem] leading-relaxed text-muted">
                Email{' '}
                <a
                  href={`mailto:${site.email}`}
                  className="font-medium text-ink underline decoration-gold/40 underline-offset-4 hover:text-gold-deep"
                >
                  {site.email}
                </a>{' '}
                with the subject “Privacy” or “Terms”. We will reply as clearly as we can.
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
