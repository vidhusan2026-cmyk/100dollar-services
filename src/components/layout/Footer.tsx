import { Link } from 'react-router-dom'
import { ArrowRight, ArrowUpRight, Mail, Send } from 'lucide-react'
import { categories, countServicesInCategory } from '../../data/services'
import { mailtoLink, site, telegramContactLink, whatsappLink } from '../../config/site'
import { Logo } from '../ui/Logo'
import { WhatsAppIcon } from '../icons/WhatsAppIcon'

const companyLinks = [
  { label: 'About us', to: '/about' },
  { label: 'Portfolio', to: '/portfolio' },
  { label: 'Services', to: '/services' },
  { label: 'FAQ', to: '/faq' },
  { label: 'Contact', to: '/contact' },
]

const legalLinks = [
  { label: 'Privacy', to: '/privacy' },
  { label: 'Terms', to: '/terms' },
]

export function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="relative overflow-hidden border-t border-[#d7dee8]/70 bg-[linear-gradient(180deg,rgba(255,255,255,0.6),rgba(229,232,237,0.62))]">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute -left-40 top-0 size-[28rem] rounded-full bg-white/70 blur-3xl" />
        <div className="absolute -right-32 bottom-0 size-[24rem] rounded-full bg-[#dcebfa]/50 blur-3xl" />
      </div>

      <div className="shell relative py-16 sm:py-20">
        <div className="grid gap-12 lg:grid-cols-[1.25fr_1fr_0.8fr_1.1fr] lg:gap-10">
          <div>
            <Logo />
            <p className="mt-5 max-w-xs text-sm leading-relaxed text-muted">
              An emerging, online-first digital services company. Clear scope, thoughtful work and a team of
              approximately 30 being built around it.
            </p>
            <p className="mt-4 text-[0.6875rem] uppercase tracking-[0.18em] text-muted">{site.location}</p>
            <Link
              to="/about"
              className="mt-5 inline-flex items-center gap-1.5 text-xs font-semibold text-gold-deep transition-colors hover:text-ink"
            >
              More about us
              <ArrowUpRight className="size-3.5" aria-hidden="true" />
            </Link>
          </div>

          <div>
            <h2 className="text-[0.625rem] font-semibold uppercase tracking-[0.22em] text-muted">Services</h2>
            <ul className="mt-4 space-y-2.5">
              {categories.map((category) => (
                <li key={category.slug}>
                  <Link
                    to={`/services/${category.slug}`}
                    className="group inline-flex items-center gap-1.5 text-[0.8125rem] text-ink/80 transition-colors hover:text-ink"
                  >
                    {category.name}
                    <span className="text-[0.625rem] text-muted">
                      {countServicesInCategory(category.slug)}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="text-[0.625rem] font-semibold uppercase tracking-[0.22em] text-muted">Company</h2>
            <ul className="mt-4 space-y-2.5">
              {companyLinks.map((link) => (
                <li key={link.to}>
                  <Link
                    to={link.to}
                    className="text-[0.8125rem] text-ink/80 transition-colors hover:text-ink"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
            <h2 className="mt-7 text-[0.625rem] font-semibold uppercase tracking-[0.22em] text-muted">Legal</h2>
            <ul className="mt-4 space-y-2.5">
              {legalLinks.map((link) => (
                <li key={link.to}>
                  <Link
                    to={link.to}
                    className="text-[0.8125rem] text-ink/80 transition-colors hover:text-ink"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="text-[0.625rem] font-semibold uppercase tracking-[0.22em] text-muted">Contact</h2>
            <p className="mt-4 text-sm leading-relaxed text-muted">
              General enquiries, feedback, complaints and suggestions are all welcome. We read every message.
            </p>
            <div className="mt-5 space-y-2.5">
              <a
                href={mailtoLink('General enquiry — 100 Dollar Services')}
                className="group flex items-center gap-3 text-[0.8125rem] text-muted transition-colors hover:text-ink"
              >
                <span className="glass-chip grid size-8 place-items-center rounded-full text-gold-deep transition-colors group-hover:border-white">
                  <Mail className="size-3.5" aria-hidden="true" />
                </span>
                <span className="break-all">{site.email}</span>
              </a>
              <a
                href={telegramContactLink()}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center gap-3 text-[0.8125rem] text-muted transition-colors hover:text-ink"
              >
                <span className="glass-chip grid size-8 place-items-center rounded-full text-gold-deep transition-colors group-hover:border-white">
                  <Send className="size-3.5" aria-hidden="true" />
                </span>
                Telegram
              </a>
              <a
                href={whatsappLink()}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center gap-3 text-[0.8125rem] text-muted transition-colors hover:text-ink"
              >
                <span className="glass-chip grid size-8 place-items-center rounded-full text-gold-deep transition-colors group-hover:border-white">
                  <WhatsAppIcon className="size-3.5" />
                </span>
                WhatsApp
              </a>
            </div>
            <Link
              to="/contact#enquiry"
              className="mt-6 inline-flex items-center gap-1.5 text-xs font-semibold text-gold-deep transition-colors hover:text-ink"
            >
              Start an enquiry
              <ArrowRight className="size-3.5" aria-hidden="true" />
            </Link>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-3 border-t border-line/80 pt-6 text-[0.6875rem] text-muted sm:flex-row sm:items-center sm:justify-between">
          <p>© {year} 100 Dollar Services. All rights reserved.</p>
          <p className="flex flex-wrap items-center gap-x-4 gap-y-1">
            <span>Online-first · Working worldwide</span>
            <span className="hidden sm:inline" aria-hidden="true">
              ·
            </span>
            <span>Designed for clarity</span>
          </p>
        </div>
      </div>
    </footer>
  )
}
