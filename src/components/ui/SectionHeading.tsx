import type { ReactNode } from 'react'
import { cn } from '../../lib/utils'

type SectionHeadingProps = {
  eyebrow?: string
  title: ReactNode
  description?: ReactNode
  align?: 'left' | 'center'
  className?: string
  as?: 'h2' | 'h3'
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = 'left',
  className,
  as: Heading = 'h2',
}: SectionHeadingProps) {
  return (
    <div className={cn(align === 'center' && 'mx-auto max-w-2xl text-center', className)}>
      {eyebrow && (
        <p className={cn('eyebrow mb-4', align === 'center' && 'justify-center')}>{eyebrow}</p>
      )}
      <Heading className="display-title text-[2.25rem] leading-[1.02] sm:text-[2.9rem] lg:text-[3.4rem]">
        {title}
      </Heading>
      {description && (
        <p className={cn('mt-4 max-w-2xl text-[0.975rem] leading-relaxed text-muted sm:text-base', align === 'center' && 'mx-auto')}>
          {description}
        </p>
      )}
    </div>
  )
}
