import { useEffect, useRef, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import {
  ArrowRight,
  ArrowUpRight,
  ChevronDown,
  Mail,
  Menu,
  Search,
  Send,
  X,
} from 'lucide-react'
import { categories, countServicesInCategory, getFeaturedServices, servicePath } from '../../data/services'
import { categoryIcons } from '../../lib/icons'
import { cn } from '../../lib/utils'
import { mailtoLink, site, telegramContactLink, whatsappLink } from '../../config/site'
import { Logo } from '../ui/Logo'
import { buttonStyles } from '../ui/buttonStyles'
import { SearchDialog } from '../SearchDialog'
import { WhatsAppIcon } from '../icons/WhatsAppIcon'

const navItems = [
  { label: 'Home', to: '/' },
  { label: 'Portfolio', to: '/portfolio' },
  { label: 'About', to: '/about' },
  { label: 'FAQ', to: '/faq' },
  { label: 'Contact', to: '/contact' },
]

export function Header() {
  const [servicesOpen, setServicesOpen] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const [searchOpen, setSearchOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const headerRef = useRef<HTMLElement>(null)
  const mobileCloseRef = useRef<HTMLButtonElement>(null)
  const servicesButtonRef = useRef<HTMLButtonElement>(null)
  const location = useLocation()
  const featured = getFeaturedServices(3)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    setServicesOpen(false)
    setMobileOpen(false)
    setSearchOpen(false)
  }, [location.pathname, location.hash])

  useEffect(() => {
    if (!servicesOpen) return
    const onPointerDown = (event: PointerEvent) => {
      if (headerRef.current && !headerRef.current.contains(event.target as Node)) {
        setServicesOpen(false)
      }
    }
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setServicesOpen(false)
        servicesButtonRef.current?.focus()
      }
    }
    document.addEventListener('pointerdown', onPointerDown)
    document.addEventListener('keydown', onKeyDown)
    return () => {
      document.removeEventListener('pointerdown', onPointerDown)
      document.removeEventListener('keydown', onKeyDown)
    }
  }, [servicesOpen])

  useEffect(() => {
    if (!mobileOpen) return
    const previous = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    const timer = window.setTimeout(() => mobileCloseRef.current?.focus(), 60)
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setMobileOpen(false)
    }
    document.addEventListener('keydown', onKeyDown)
    return () => {
      document.body.style.overflow = previous
      window.clearTimeout(timer)
      document.removeEventListener('keydown', onKeyDown)
    }
  }, [mobileOpen])

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault()
        setSearchOpen(true)
      }
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [])

  const closeMobile = () => setMobileOpen(false)

  return (
    <>
      <div className="hidden border-b border-white/60 bg-white/40 text-ink backdrop-blur-xl lg:block">
        <div className="shell flex h-9 items-center justify-between text-[0.6875rem]">
          <p className="flex items-center gap-2 text-muted">
            <span className="size-1.5 rounded-full bg-gold-deep shadow-[0_0_0_3px_rgba(207,226,245,0.45)]" aria-hidden="true" />
            Online-first digital services · Working worldwide
          </p>
          <div className="flex items-center gap-5">
            <a
              href={mailtoLink('General enquiry — 100 Dollar Services')}
              className="inline-flex items-center gap-1.5 text-muted transition-colors hover:text-ink"
            >
              <Mail className="size-3" aria-hidden="true" />
              {site.email}
            </a>
            <a
              href={telegramContactLink()}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-muted transition-colors hover:text-ink"
            >
              <Send className="size-3" aria-hidden="true" />
              Telegram
            </a>
            <a
              href={whatsappLink()}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-muted transition-colors hover:text-ink"
            >
              <WhatsAppIcon className="size-3" />
              WhatsApp
            </a>
          </div>
        </div>
      </div>

      <header
        ref={headerRef}
        className={cn(
          'glass-nav sticky top-0 z-40 transition-shadow duration-300',
          scrolled ? 'shadow-[0_24px_60px_-46px_rgba(32,36,44,0.55)]' : '',
        )}
      >
        <div className="shell flex h-[4.4rem] items-center justify-between gap-4 sm:h-20">
          <Logo />

          <nav aria-label="Primary" className="hidden items-center gap-0.5 lg:flex">
            <NavLink
              to="/"
              end
              className={({ isActive }) =>
                cn(
                  'relative rounded-full px-3 py-2 text-[0.8125rem] font-medium transition-colors',
                  isActive
                    ? 'text-ink after:absolute after:inset-x-3 after:-bottom-0.5 after:h-px after:bg-gold-deep'
                    : 'text-muted hover:text-ink',
                )
              }
            >
              Home
            </NavLink>

            <div className="relative">
              <button
                ref={servicesButtonRef}
                type="button"
                aria-expanded={servicesOpen}
                aria-controls="services-menu"
                onClick={() => setServicesOpen((open) => !open)}
                className={cn(
                  'relative flex items-center gap-1 rounded-full px-3 py-2 text-[0.8125rem] font-medium transition-colors',
                  servicesOpen || location.pathname.startsWith('/services')
                    ? 'text-ink after:absolute after:inset-x-3 after:-bottom-0.5 after:h-px after:bg-gold-deep'
                    : 'text-muted hover:text-ink',
                )}
              >
                Services
                <ChevronDown
                  className={cn('size-3.5 transition-transform duration-200', servicesOpen && 'rotate-180')}
                  aria-hidden="true"
                />
              </button>
            </div>

            {navItems.slice(1).map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                className={({ isActive }) =>
                  cn(
                    'relative rounded-full px-3 py-2 text-[0.8125rem] font-medium transition-colors',
                    isActive
                      ? 'text-ink after:absolute after:inset-x-3 after:-bottom-0.5 after:h-px after:bg-gold-deep'
                      : 'text-muted hover:text-ink',
                  )
                }
              >
                {item.label}
              </NavLink>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setSearchOpen(true)}
              className="glass-chip grid size-10 place-items-center rounded-full text-ink transition-colors hover:border-white hover:bg-white/70"
              aria-label="Search all services"
              title="Search services (Ctrl+K)"
            >
              <Search className="size-4" aria-hidden="true" />
            </button>
            <Link
              to="/contact#enquiry"
              className={buttonStyles({ variant: 'primary', size: 'sm', className: 'max-sm:hidden' })}
            >
              Start a project
              <ArrowUpRight className="size-3.5" aria-hidden="true" />
            </Link>
            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              className="glass-chip grid size-10 place-items-center rounded-full text-ink transition-colors hover:border-white hover:bg-white/70 lg:hidden"
              aria-label="Open menu"
              aria-expanded={mobileOpen}
            >
              <Menu className="size-[1.15rem]" aria-hidden="true" />
            </button>
          </div>
        </div>

        {servicesOpen && (
          <div
            id="services-menu"
            className="absolute inset-x-0 top-full hidden border-t border-white/70 bg-[#f7f8fa]/96 shadow-[0_36px_70px_-42px_rgba(32,36,44,0.35)] backdrop-blur-2xl lg:block"
          >
            <div className="shell grid grid-cols-[1.4fr_0.6fr] gap-10 py-7">
              <div>
                <div className="flex items-center justify-between">
                  <p className="text-[0.625rem] font-semibold uppercase tracking-[0.2em] text-muted">
                    Six disciplines · 30 services
                  </p>
                  <Link
                    to="/services"
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-ink transition-colors hover:text-gold-deep"
                  >
                    View all services
                    <ArrowRight className="size-3.5" aria-hidden="true" />
                  </Link>
                </div>
                <div className="mt-4 grid grid-cols-2 gap-1">
                  {categories.map((category) => {
                    const Icon = categoryIcons[category.icon]
                    return (
                      <Link
                        key={category.slug}
                        to={`/services/${category.slug}`}
                        className="group flex items-start gap-3 rounded-xl p-3 transition-colors hover:bg-white/60"
                      >
                        <span className="glass-chip mt-0.5 grid size-8 shrink-0 place-items-center rounded-lg text-gold-deep transition-colors group-hover:border-white">
                          <Icon className="size-3.5" aria-hidden="true" />
                        </span>
                        <span className="min-w-0">
                          <span className="flex items-baseline gap-2">
                            <span className="text-[0.8125rem] font-semibold text-ink">{category.name}</span>
                            <span className="text-[0.625rem] text-muted">
                              {countServicesInCategory(category.slug)}
                            </span>
                          </span>
                          <span className="mt-0.5 block text-xs leading-snug text-muted">{category.tagline}</span>
                        </span>
                      </Link>
                    )
                  })}
                </div>
              </div>

              <div className="border-l border-line pl-8">
                <p className="text-[0.625rem] font-semibold uppercase tracking-[0.2em] text-muted">
                  Popular services
                </p>
                <ul className="mt-3 space-y-1">
                  {featured.map((service) => (
                    <li key={service.slug}>
                      <Link
                        to={servicePath(service)}
                        className="group flex items-center justify-between gap-3 rounded-lg py-2 text-[0.8125rem] text-ink transition-colors hover:text-gold-deep"
                      >
                        <span className="truncate">{service.name}</span>
                        <ArrowUpRight
                          className="size-3.5 shrink-0 text-muted transition-transform group-hover:-translate-y-0.5 group-hover:text-gold-deep"
                          aria-hidden="true"
                        />
                      </Link>
                    </li>
                  ))}
                </ul>
                <div className="glass-panel mt-6 rounded-xl p-4">
                  <p className="text-xs font-semibold text-ink">Not sure where to start?</p>
                  <p className="mt-1 text-xs leading-relaxed text-muted">
                    Tell us the outcome you need. We will suggest the smallest sensible scope.
                  </p>
                  <Link
                    to="/contact#enquiry"
                    className="mt-3 inline-flex items-center gap-1.5 text-xs font-semibold text-gold-deep hover:text-ink"
                  >
                    Start an enquiry
                    <ArrowRight className="size-3" aria-hidden="true" />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        )}
      </header>

      <SearchDialog open={searchOpen} onClose={() => setSearchOpen(false)} />

      {mobileOpen && (
        <div
          className="fixed inset-0 z-[70] lg:hidden"
          role="dialog"
          aria-modal="true"
          aria-label="Site menu"
        >
          <div className="animate-fade absolute inset-0 bg-[#20242c]/30 backdrop-blur-md" onClick={closeMobile} />
          <div className="animate-drawer absolute inset-y-0 right-0 flex w-full max-w-[27rem] flex-col border-l border-white/70 bg-[linear-gradient(160deg,rgba(255,255,255,0.94),rgba(238,242,247,0.97))] shadow-2xl backdrop-blur-2xl">
            <div className="flex h-[4.4rem] shrink-0 items-center justify-between border-b border-line px-5">
              <Logo />
              <button
                ref={mobileCloseRef}
                type="button"
                onClick={closeMobile}
                className="glass-chip grid size-10 place-items-center rounded-full text-ink transition-colors hover:border-white hover:bg-white/70"
                aria-label="Close menu"
              >
                <X className="size-[1.15rem]" aria-hidden="true" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto px-5 py-6">
              <nav aria-label="Mobile primary" className="space-y-1">
                <Link
                  to="/"
                  onClick={closeMobile}
                  className="block border-b border-line/70 py-3 font-display text-[1.9rem] font-semibold leading-none tracking-[-0.04em] text-ink"
                >
                  Home
                </Link>

                <div className="border-b border-line/70 py-4">
                  <div className="flex items-center justify-between">
                    <span className="font-display text-[1.9rem] leading-none text-ink">Services</span>
                    <Link
                      to="/services"
                      onClick={closeMobile}
                      className="text-xs font-semibold text-gold-deep underline decoration-gold/40 underline-offset-4"
                    >
                      All 30
                    </Link>
                  </div>
                  <div className="mt-4 grid grid-cols-2 gap-2">
                    {categories.map((category) => {
                      const Icon = categoryIcons[category.icon]
                      return (
                        <Link
                          key={category.slug}
                          to={`/services/${category.slug}`}
                          onClick={closeMobile}
                          className="glass-chip rounded-xl px-3 py-2.5 transition-colors hover:border-white"
                        >
                          <Icon className="mb-2 size-3.5 text-gold-deep" aria-hidden="true" />
                          <span className="block text-xs font-semibold leading-snug text-ink">{category.name}</span>
                        </Link>
                      )
                    })}
                  </div>
                </div>

                {navItems.slice(1).map((item) => (
                  <Link
                    key={item.to}
                    to={item.to}
                    onClick={closeMobile}
                    className="block border-b border-line/70 py-3 font-display text-[1.9rem] font-semibold leading-none tracking-[-0.04em] text-ink"
                  >
                    {item.label}
                  </Link>
                ))}
              </nav>

              <div className="glass-dark mt-7 rounded-2xl p-5 text-paper">
                <p className="font-display text-2xl leading-tight">Have a project in mind?</p>
                <p className="mt-2 text-xs leading-relaxed text-paper/70">
                  Tell us what you need. We will reply with a few useful questions.
                </p>
                <Link
                  to="/contact#enquiry"
                  onClick={closeMobile}
                  className={buttonStyles({ variant: 'gold', size: 'sm', className: 'mt-4 w-full' })}
                >
                  Start an enquiry
                  <ArrowRight className="size-3.5" aria-hidden="true" />
                </Link>
              </div>

              <div className="mt-6 space-y-1 border-t border-line pt-5">
                <a
                  href={mailtoLink('General enquiry — 100 Dollar Services')}
                  className="flex items-center gap-3 rounded-lg py-2 text-sm text-ink transition-colors hover:text-gold-deep"
                >
                  <Mail className="size-4 text-gold-deep" aria-hidden="true" />
                  <span className="truncate">{site.email}</span>
                </a>
                <a
                  href={telegramContactLink()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 rounded-lg py-2 text-sm text-ink transition-colors hover:text-gold-deep"
                >
                  <Send className="size-4 text-gold-deep" aria-hidden="true" />
                  Telegram
                </a>
                <a
                  href={whatsappLink()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 rounded-lg py-2 text-sm text-ink transition-colors hover:text-gold-deep"
                >
                  <WhatsAppIcon className="size-4 text-gold-deep" />
                  WhatsApp
                </a>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  )
}
