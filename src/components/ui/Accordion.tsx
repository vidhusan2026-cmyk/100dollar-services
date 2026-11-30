import { useId, useState } from 'react'
import { Plus } from 'lucide-react'
import { cn } from '../../lib/utils'

export type AccordionItem = {
  id: string
  question: string
  answer: string
  category?: string
}

type AccordionProps = {
  items: AccordionItem[]
  defaultOpenId?: string
  className?: string
  showCategory?: boolean
}

export function Accordion({ items, defaultOpenId, className, showCategory = false }: AccordionProps) {
  const [openId, setOpenId] = useState<string | null>(defaultOpenId ?? null)
  const baseId = useId()

  return (
    <div className={cn('glass-panel divide-y divide-line/80 rounded-2xl px-5 sm:px-6', className)}>
      {items.map((item) => {
        const isOpen = openId === item.id
        const buttonId = `${baseId}-${item.id}-button`
        const panelId = `${baseId}-${item.id}-panel`

        return (
          <div key={item.id}>
            <h3>
              <button
                type="button"
                id={buttonId}
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => setOpenId(isOpen ? null : item.id)}
                className="group flex w-full items-start justify-between gap-6 py-5 text-left transition-colors hover:text-gold-deep"
              >
                <span className="flex min-w-0 flex-col gap-1.5">
                  {showCategory && item.category && (
                    <span className="text-[0.625rem] font-semibold uppercase tracking-[0.18em] text-gold-deep">
                      {item.category}
                    </span>
                  )}
                  <span className="text-[0.9375rem] font-semibold leading-snug text-ink group-hover:text-gold-deep sm:text-base">
                    {item.question}
                  </span>
                </span>
                <span
                  className={cn(
                    'mt-0.5 grid size-7 shrink-0 place-items-center rounded-full border border-line text-ink transition-all duration-300',
                    isOpen && 'rotate-45 border-white/20 bg-ink text-paper shadow-[0_6px_16px_-8px_rgba(32,36,44,0.6)]',
                  )}
                  aria-hidden="true"
                >
                  <Plus className="size-3.5" />
                </span>
              </button>
            </h3>
            <div
              id={panelId}
              role="region"
              aria-labelledby={buttonId}
              aria-hidden={!isOpen}
              inert={!isOpen}
              className={cn(
                'grid transition-all duration-300 ease-out',
                isOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0',
              )}
            >
              <div className="overflow-hidden">
                <p className="max-w-3xl pb-5 pr-10 text-[0.9rem] leading-relaxed text-muted sm:text-[0.9375rem]">
                  {item.answer}
                </p>
              </div>
            </div>
          </div>
        )
      })}
    </div>
  )
}
