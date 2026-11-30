import { Link } from 'react-router-dom'
import { ArrowRight, Mail, Send } from 'lucide-react'
import { site, mailtoLink, telegramContactLink, whatsappLink } from '../config/site'
import { buttonStyles } from './ui/buttonStyles'
import { WhatsAppIcon } from './icons/WhatsAppIcon'

type ContactCtaProps = {
  title?: string
  description?: string
  compact?: boolean
}

export function ContactCta({
  title = 'Tell us what you are working on.',
  description = 'A short conversation is usually enough to work out whether we are the right fit. Share the goal, the deadline and anything that is already in place — we will take it from there.',
  compact = false,
}: ContactCtaProps) {
  return (
    <section className="shell pb-16 sm:pb-20 lg:pb-24">
      <div className="glass-dark grain relative overflow-hidden rounded-[1.75rem] px-6 py-10 text-paper sm:px-10 sm:py-14 lg:px-16 lg:py-16">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-20 -top-28 size-80 rounded-full border border-white/10 bg-[#dcebfa]/10 blur-[1px] sm:size-[26rem]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-40 right-16 size-72 rounded-full bg-[#dcebfa]/10 blur-3xl"
        />
        <div className="relative grid gap-10 lg:grid-cols-[1.25fr_0.75fr] lg:items-end">
          <div>
            <p className="eyebrow text-gold-soft">Start a conversation</p>
            <h2 className="display-title mt-4 max-w-2xl text-[2.3rem] leading-[1.02] sm:text-[3rem] lg:text-[3.6rem]">
              {title}
            </h2>
            {!compact && <p className="mt-5 max-w-xl text-[0.95rem] leading-relaxed text-paper/75">{description}</p>}
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <Link to="/contact#enquiry" className={buttonStyles({ variant: 'gold', size: 'lg' })}>
                Start an enquiry
                <ArrowRight className="size-4" aria-hidden="true" />
              </Link>
              <a
                href={mailtoLink('Project enquiry — 100 Dollar Services')}
                className={buttonStyles({ variant: 'light', size: 'lg' })}
              >
                <Mail className="size-4" aria-hidden="true" />
                Email us
              </a>
            </div>
          </div>
          <div className="space-y-3 lg:pb-1">
            <p className="text-[0.6875rem] font-semibold uppercase tracking-[0.2em] text-paper/65">
              Other ways to reach us
            </p>
            <a
              href={telegramContactLink()}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center justify-between gap-4 rounded-xl border border-paper/12 bg-paper/[0.04] px-4 py-3.5 transition-colors hover:border-paper/25 hover:bg-paper/[0.08]"
            >
              <span className="flex items-center gap-3 text-sm font-medium">
                <Send className="size-4 text-gold-soft" aria-hidden="true" />
                Telegram
              </span>
              <ArrowRight className="size-4 text-paper/60 transition-transform group-hover:translate-x-0.5 group-hover:text-paper" aria-hidden="true" />
            </a>
            <a
              href={whatsappLink()}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center justify-between gap-4 rounded-xl border border-paper/12 bg-paper/[0.04] px-4 py-3.5 transition-colors hover:border-paper/25 hover:bg-paper/[0.08]"
            >
              <span className="flex items-center gap-3 text-sm font-medium">
                <WhatsAppIcon className="size-4 text-gold-soft" />
                WhatsApp
              </span>
              <ArrowRight className="size-4 text-paper/60 transition-transform group-hover:translate-x-0.5 group-hover:text-paper" aria-hidden="true" />
            </a>
            <p className="pt-1 text-xs leading-relaxed text-paper/65">
              Prefer email? Write to{' '}
              <a href={mailtoLink()} className="text-paper/70 underline decoration-paper/30 underline-offset-2 hover:text-paper">
                {site.email}
              </a>
              . We read every message.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
