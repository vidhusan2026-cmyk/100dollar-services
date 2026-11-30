import { Link } from 'react-router-dom'
import { ArrowRight, Check, Globe2, Users } from 'lucide-react'
import { Seo, breadcrumbJsonLd } from '../components/Seo'
import { PageHeader } from '../components/PageHeader'
import { ContactCta } from '../components/ContactCta'
import { processSteps, principles } from '../data/process'
import { teamDepartments, teamMembers, teamSummary } from '../data/team'
import { categories, services } from '../data/services'
import { site } from '../config/site'
import { buttonStyles } from '../components/ui/buttonStyles'

export default function About() {
  const jsonLd = [
    breadcrumbJsonLd([
      { label: 'Home', to: '/' },
      { label: 'About' },
    ]),
    {
      '@context': 'https://schema.org',
      '@type': 'AboutPage',
      name: 'About 100 Dollar Services',
      description:
        '100 Dollar Services is an emerging, online-first digital services company being developed around a team of approximately 30 members.',
      url: `${site.url}/about`,
      mainEntity: {
        '@type': 'Organization',
        name: site.name,
        url: site.url,
        email: site.email,
        description: site.description,
        areaServed: 'Worldwide',
      },
    },
  ]

  return (
    <>
      <Seo
        title="About Our Emerging Digital Studio | 100 Dollar Services"
        description="100 Dollar Services is an emerging, online-first digital services company being developed around a team of approximately 30 members. Read how we work, what we value and how our team is structured."
        path="/about"
        jsonLd={jsonLd}
      />

      <PageHeader
        eyebrow="About us"
        title={
          <>
            An emerging studio,
            <br className="hidden sm:block" /> built with intent.
          </>
        }
        description="100 Dollar Services is an online-first digital services company in development. We are building the team, the standards and the systems together — without borrowing credibility we have not earned."
        crumbs={[{ label: 'Home', to: '/' }, { label: 'About' }]}
      >
        <div className="mt-7 flex flex-wrap gap-2 text-[0.6875rem] text-muted">
          <span className="glass-chip rounded-full px-3 py-1.5">Online-first</span>
          <span className="glass-chip rounded-full px-3 py-1.5">
            Team of {teamSummary.approximateSize}
          </span>
          <span className="glass-chip rounded-full px-3 py-1.5">
            Working worldwide
          </span>
        </div>
      </PageHeader>

      <section className="shell py-14 sm:py-20">
        <div className="grid gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:gap-16">
          <div>
            <p className="eyebrow">The company</p>
            <h2 className="display-title mt-4 text-[2.3rem] leading-[1.02] sm:text-[3rem]">
              Good digital work should be easier to buy.
            </h2>
            <div className="mt-5 space-y-4 text-[0.95rem] leading-relaxed text-muted">
              <p>
                100 Dollar Services is an emerging, online-first digital services company. We are building
                the business around a simple idea: good digital work should be clearly scoped, thoughtfully
                made and straightforward to buy.
              </p>
              <p>
                The team is being developed around approximately 30 members across design, engineering,
                marketing, content, video and client operations. Rather than inventing a leadership page or
                borrowing credibility, we are taking the slower route: define the standards, build the team,
                and publish real work only when it is ready and approved.
              </p>
              <p>
                Today, that means a focused service catalogue, a transparent enquiry process and a small,
                accountable team around every project. Tomorrow, it means a body of real client work and a
                team page with real names on it.
              </p>
            </div>

            <div className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-4">
              {[
                { value: '06', label: 'disciplines' },
                { value: String(services.length), label: 'services' },
                { value: '~30', label: 'team members' },
                { value: '01', label: 'point of contact' },
              ].map((stat) => (
                <div key={stat.label} className="border-t border-line-strong pt-3">
                  <p className="font-display text-[2.1rem] leading-none text-ink">{stat.value}</p>
                  <p className="mt-1 text-[0.6875rem] uppercase tracking-[0.13em] text-muted">{stat.label}</p>
                </div>
              ))}
            </div>
          </div>

          <aside className="rounded-2xl glass-panel p-6 sm:p-7">
            <p className="text-[0.625rem] font-semibold uppercase tracking-[0.18em] text-muted">
              Company at a glance
            </p>
            <dl className="mt-5 divide-y divide-line text-[0.8125rem]">
              {[
                ['Type', 'Emerging digital services company'],
                ['Model', 'Online-first · Async-friendly'],
                ['Team', `${teamSummary.approximateSize} members, in development`],
                ['Disciplines', `${categories.length} connected service areas`],
                ['Services', `${services.length} scoped services`],
                ['Location', 'Working with clients worldwide'],
              ].map(([label, value]) => (
                <div key={label} className="flex items-start justify-between gap-6 py-3 first:pt-0 last:pb-0">
                  <dt className="shrink-0 text-muted">{label}</dt>
                  <dd className="text-right font-medium text-ink">{value}</dd>
                </div>
              ))}
            </dl>
            <div className="mt-5 flex items-start gap-2.5 glass-soft rounded-xl p-3.5">
              <Globe2 className="mt-0.5 size-4 shrink-0 text-gold-deep" aria-hidden="true" />
              <p className="text-[0.6875rem] leading-relaxed text-muted">
                No public office address is listed while the company is being established. Email is the
                most reliable way to reach us.
              </p>
            </div>
          </aside>
        </div>
      </section>

      <section id="how-we-work" className="scroll-mt-24 section-band py-14 sm:py-20">
        <div className="shell">
          <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
            <div>
              <p className="eyebrow">How we work</p>
              <h2 className="display-title mt-4 text-[2.3rem] leading-[1.02] sm:text-[3rem]">
                Clear steps.
                <br />
                Fewer surprises.
              </h2>
              <p className="mt-4 max-w-md text-[0.9rem] leading-relaxed text-muted">
                Every engagement follows the same simple rhythm. The detail changes, the clarity does not.
              </p>
            </div>
            <div className="grid gap-x-8 gap-y-8 sm:grid-cols-2">
              {processSteps.map((step) => (
                <div key={step.number} className="border-t border-line-strong pt-4">
                  <span className="font-display text-[2rem] leading-none text-gold-deep">{step.number}</span>
                  <h3 className="mt-2.5 text-sm font-semibold text-ink">{step.title}</h3>
                  <p className="mt-2 text-[0.85rem] leading-relaxed text-muted">{step.description}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {principles.map((principle) => (
              <div key={principle.title} className="rounded-2xl glass-panel p-5">
                <Check className="size-4 text-gold-deep" aria-hidden="true" />
                <h3 className="mt-3 text-sm font-semibold text-ink">{principle.title}</h3>
                <p className="mt-2 text-[0.8125rem] leading-relaxed text-muted">{principle.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="team" className="shell scroll-mt-24 py-14 sm:py-20">
        <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
          <div>
            <p className="eyebrow">The team</p>
            <h2 className="display-title mt-4 text-[2.3rem] leading-[1.02] sm:text-[3rem]">
              {teamSummary.headline}
            </h2>
            <p className="mt-4 text-[0.95rem] leading-relaxed text-muted">{teamSummary.intro}</p>
            <p className="mt-4 text-[0.85rem] leading-relaxed text-muted">{teamSummary.note}</p>
            <div className="mt-6 flex items-center gap-2 text-[0.6875rem] uppercase tracking-[0.16em] text-muted">
              <Users className="size-3.5" aria-hidden="true" />
              Profiles published only with consent
            </div>
          </div>

          <div className="space-y-3">
            {teamDepartments.map((department) => (
              <div
                key={department.name}
                className="flex flex-col gap-2 rounded-xl glass-panel p-4 sm:flex-row sm:items-start sm:justify-between sm:gap-8"
              >
                <div>
                  <h3 className="text-sm font-semibold text-ink">{department.name}</h3>
                  <p className="mt-0.5 text-[0.6875rem] uppercase tracking-[0.12em] text-gold-deep">
                    {department.focus}
                  </p>
                </div>
                <p className="max-w-sm text-[0.8125rem] leading-relaxed text-muted sm:text-right">
                  {department.description}
                </p>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-10">
          {teamMembers.length > 0 ? (
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {teamMembers.map((member) => (
                <article key={member.name} className="rounded-2xl glass-panel p-5">
                  {member.image ? (
                    <img
                      src={member.image}
                      alt={`Portrait of ${member.name}`}
                      loading="lazy"
                      className="mb-4 aspect-square w-full rounded-xl object-cover"
                    />
                  ) : (
                    <div className="mb-4 grid aspect-square w-full place-items-center rounded-xl bg-paper-deep font-display text-4xl text-gold-deep">
                      {member.name.charAt(0)}
                    </div>
                  )}
                  <h3 className="text-sm font-semibold text-ink">{member.name}</h3>
                  <p className="text-xs text-gold-deep">{member.role}</p>
                  <p className="mt-2 text-[0.8125rem] leading-relaxed text-muted">{member.bio}</p>
                </article>
              ))}
            </div>
          ) : (
            <div className="rounded-2xl border border-dashed border-line-strong bg-paper-deep/25 p-6 sm:p-8">
              <div className="flex flex-col gap-4 sm:flex-row sm:items-start">
                <span className="grid size-11 shrink-0 place-items-center glass-chip rounded-full text-gold-deep">
                  <Users className="size-5" aria-hidden="true" />
                </span>
                <div>
                  <h3 className="font-display text-[1.7rem] leading-tight text-ink">
                    Individual profiles are being prepared.
                  </h3>
                  <p className="mt-2 max-w-2xl text-[0.875rem] leading-relaxed text-muted">
                    We do not publish names, photographs, roles or credentials until they are confirmed and
                    the person has agreed to be listed. As the team takes shape, this section will introduce
                    the people behind the work — with real information, not placeholders.
                  </p>
                  <Link
                    to="/contact"
                    className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-gold-deep transition-colors hover:text-ink"
                  >
                    Contact the team
                    <ArrowRight className="size-3.5" aria-hidden="true" />
                  </Link>
                </div>
              </div>
            </div>
          )}
        </div>
      </section>

      <section className="section-band py-14 sm:py-20">
        <div className="shell grid gap-8 lg:grid-cols-[1fr_1fr] lg:items-center lg:gap-16">
          <div>
            <p className="eyebrow">A note on transparency</p>
            <h2 className="display-title mt-4 text-[2.2rem] leading-[1.03] sm:text-[2.8rem]">
              We would rather be honest than impressive.
            </h2>
          </div>
          <div className="space-y-3">
            {[
              'The portfolio currently contains labelled demo concepts, not client work.',
              'No client names, partnerships, reviews or testimonials have been invented.',
              'Team profiles will be published only after verification and consent.',
            ].map((item) => (
              <p key={item} className="flex items-start gap-2.5 text-[0.875rem] leading-relaxed text-muted">
                <Check className="mt-1 size-3.5 shrink-0 text-gold-deep" aria-hidden="true" />
                {item}
              </p>
            ))}
            <Link
              to="/portfolio"
              className={buttonStyles({ variant: 'outline', size: 'sm', className: 'mt-2' })}
            >
              See the portfolio
              <ArrowRight className="size-3.5" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      <div className="pt-16 sm:pt-20">
        <ContactCta
          title="Want to build something with us?"
          description="We are taking on projects while the team grows. Tell us what you need and we will be straight about whether we are the right fit."
        />
      </div>
    </>
  )
}
