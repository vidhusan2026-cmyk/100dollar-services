import { cn } from '../../lib/utils'

export type ButtonVariant = 'primary' | 'gold' | 'outline' | 'ghost' | 'light'
export type ButtonSize = 'sm' | 'md' | 'lg'

type ButtonStyleOptions = {
  variant?: ButtonVariant
  size?: ButtonSize
  className?: string
}

const base =
  'inline-flex items-center justify-center gap-2 rounded-full font-semibold transition-all duration-300 disabled:cursor-not-allowed disabled:opacity-55 focus-visible:outline-2 focus-visible:outline-offset-3'

const variants: Record<ButtonVariant, string> = {
  primary:
    'border border-white/10 bg-[linear-gradient(180deg,#333a45_0%,#20242c_52%,#191d24_100%)] text-paper shadow-[inset_0_1px_0_rgba(255,255,255,0.22),0_14px_30px_-18px_rgba(24,28,35,0.75),0_2px_6px_-3px_rgba(24,28,35,0.3)] hover:-translate-y-px hover:shadow-[inset_0_1px_0_rgba(255,255,255,0.26),0_20px_38px_-18px_rgba(24,28,35,0.6),0_0_0_1px_rgba(220,235,250,0.35)] active:translate-y-0',
  gold: 'border border-white/80 bg-[linear-gradient(180deg,rgba(255,255,255,0.96),rgba(220,235,250,0.9))] text-ink shadow-[inset_0_1px_0_rgba(255,255,255,0.95),0_14px_32px_-18px_rgba(32,36,44,0.45),0_1px_3px_rgba(32,36,44,0.08)] backdrop-blur-xl hover:-translate-y-px hover:bg-[linear-gradient(180deg,#ffffff,rgba(230,242,252,0.95))]',
  outline:
    'border border-white/80 bg-white/45 text-ink shadow-[inset_0_1px_0_rgba(255,255,255,0.9),0_8px_20px_-16px_rgba(32,36,44,0.3)] backdrop-blur-xl hover:-translate-y-px hover:border-white hover:bg-white/70 active:translate-y-0',
  ghost: 'text-ink hover:bg-white/55 active:translate-y-px',
  light:
    'border border-white/70 bg-white/70 text-ink shadow-[inset_0_1px_0_rgba(255,255,255,0.95),0_10px_24px_-18px_rgba(32,36,44,0.35)] backdrop-blur-xl hover:-translate-y-px hover:bg-white/90 active:translate-y-0',
}

const sizes: Record<ButtonSize, string> = {
  sm: 'px-4 py-2 text-[0.8125rem]',
  md: 'px-5 py-2.5 text-sm',
  lg: 'px-6 py-3.5 text-[0.9375rem]',
}

export function buttonStyles({ variant = 'primary', size = 'md', className }: ButtonStyleOptions = {}): string {
  return cn(base, variants[variant], sizes[size], className)
}
