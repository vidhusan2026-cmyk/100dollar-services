import type { ReactNode } from 'react'
import { Breadcrumbs, type Crumb } from './ui/Breadcrumbs'
import { cn } from '../lib/utils'

type PageHeaderProps = {
  eyebrow?: string
  title: ReactNode
  description?: ReactNode
  crumbs?: Crumb[]
  children?: ReactNode
  className?: string
  tone?: 'paper' | 'deep'
}

export function PageHeader({
  eyebrow,
  title,
  description,
  crumbs,
  children,
  className,
  tone = 'paper',
}: PageHeaderProps) {
  return (
    <section
      className={cn(
        'relative overflow-hidden',
        tone === 'deep'
          ? 'glass-dark border-b border-white/10 text-paper'
          : 'border-b border-white/60',
        className,
      )}
    >
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
        <div
          className={cn(
            'absolute -right-[12%] -top-[22rem] h-[42rem] w-[42rem] rounded-full blur-3xl',
            tone === 'deep' ? 'bg-gold/10' : 'bg-[#dcebfa]/70',
          )}
        />
        <div
          className={cn(
            'absolute -left-[14%] top-8 h-[26rem] w-[26rem] rounded-full blur-3xl',
            tone === 'deep' ? 'bg-white/[0.04]' : 'bg-white/80',
          )}
        />
        <div
          className={cn(
            'absolute left-1/2 top-full h-40 w-[70%] -translate-x-1/2 -translate-y-1/2 rounded-full blur-3xl',
            tone === 'deep' ? 'bg-gold/5' : 'bg-[#e5e8ed]/60',
          )}
        />
      </div>

      <div className="shell relative py-10 sm:py-14 lg:py-20">
        {crumbs && (
          <Breadcrumbs
            items={crumbs}
            className={tone === 'deep' ? 'text-paper/60 [&_[aria-current=page]]:text-paper' : undefined}
          />
        )}
        <div className={cn('max-w-4xl', crumbs && 'mt-8 sm:mt-10')}>
          {eyebrow && (
            <p className={cn('eyebrow mb-5', tone === 'deep' && 'text-gold-soft')}>{eyebrow}</p>
          )}
          <h1 className="display-title text-[2.8rem] leading-[0.96] sm:text-[3.8rem] lg:text-[4.9rem]">
            {title}
          </h1>
          {description && (
            <p
              className={cn(
                'mt-6 max-w-2xl text-[1rem] leading-relaxed sm:text-lg',
                tone === 'deep' ? 'text-paper/70' : 'text-muted',
              )}
            >
              {description}
            </p>
          )}
          {children}
        </div>
      </div>

      <div
        aria-hidden="true"
        className={cn(
          'pointer-events-none absolute inset-x-0 bottom-0 h-px',
          tone === 'deep' ? 'bg-white/15' : 'bg-[linear-gradient(90deg,transparent,rgba(255,255,255,0.95),transparent)]',
        )}
      />
    </section>
  )
}
