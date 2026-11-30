import { Link } from 'react-router-dom'
import { cn } from '../../lib/utils'

type LogoProps = {
  variant?: 'dark' | 'light'
  className?: string
}

export function Logo({ variant = 'dark', className }: LogoProps) {
  return (
    <Link to="/" className={cn('group inline-flex items-center gap-2.5 sm:gap-3', className)}>
      <span
        className={cn(
          'relative grid size-10 shrink-0 place-items-center overflow-hidden rounded-[0.9rem] border transition-all duration-300 sm:size-11',
          variant === 'light'
            ? 'border-white/30 bg-[linear-gradient(150deg,#3a414c,#20242c)] text-paper shadow-[inset_0_1px_0_rgba(255,255,255,0.2),0_12px_26px_-16px_rgba(0,0,0,0.6)]'
            : 'border-white/12 bg-[linear-gradient(150deg,#333a45_0%,#20242c_52%,#191d24_100%)] text-paper shadow-[inset_0_1px_0_rgba(255,255,255,0.22),0_14px_30px_-18px_rgba(24,28,35,0.65)] group-hover:border-white/20 group-hover:shadow-[inset_0_1px_0_rgba(255,255,255,0.26),0_18px_34px_-18px_rgba(61,107,142,0.5)]',
        )}
      >
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-1/2 bg-[linear-gradient(180deg,rgba(255,255,255,0.22),transparent)]"
        />
        <svg viewBox="0 0 48 48" className="relative size-full" aria-hidden="true">
          <circle cx="24" cy="24" r="15.5" fill="none" stroke="currentColor" strokeOpacity="0.25" strokeWidth="1" />
          <circle cx="24" cy="24" r="18.5" fill="none" stroke="currentColor" strokeOpacity="0.1" strokeWidth="0.75" />
          <text
            x="24"
            y="28.8"
            textAnchor="middle"
            fontFamily="Manrope, ui-sans-serif, system-ui, sans-serif"
            fontWeight="700"
            fontSize="12.5"
            fill="currentColor"
            letterSpacing="-0.7"
          >
            100
          </text>
          <path d="M24 4.6l1.15 2.55 2.55 1.15-2.55 1.15L24 12l-1.15-2.55L20.3 8.3l2.55-1.15z" fill="#7ba1c2" />
        </svg>
      </span>
      <span className="min-w-0 leading-none">
        <span
          className={cn(
            'block text-[0.9rem] font-semibold tracking-[-0.03em] sm:text-[0.98rem]',
            variant === 'light' ? 'text-paper' : 'text-ink',
          )}
        >
          100 Dollar
        </span>
        <span
          className={cn(
            'mt-[0.32rem] block text-[0.52rem] font-semibold uppercase tracking-[0.3em]',
            variant === 'light' ? 'text-gold-soft' : 'text-gold-deep',
          )}
        >
          Services
        </span>
      </span>
    </Link>
  )
}
