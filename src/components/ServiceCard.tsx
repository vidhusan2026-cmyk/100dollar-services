import { Link } from 'react-router-dom'
import { ArrowUpRight } from 'lucide-react'
import { getCategory, getSubcategory, servicePath, type Service } from '../data/services'

type ServiceCardProps = {
  service: Service
  index?: number
}

export function ServiceCard({ service }: ServiceCardProps) {
  const category = getCategory(service.category)
  const subcategory = getSubcategory(service.category, service.subcategory)

  return (
    <Link
      to={servicePath(service)}
      className="card-hover group flex h-full flex-col rounded-2xl glass-panel p-5 focus-visible:outline-2 focus-visible:outline-offset-3 sm:p-6"
    >
      <div className="flex items-start justify-between gap-4">
        <span className="text-[0.625rem] font-semibold uppercase tracking-[0.17em] text-gold-deep">
          {subcategory?.name ?? category?.name}
        </span>
        <span className="grid size-8 shrink-0 place-items-center rounded-full border border-line text-ink transition-all duration-200 group-hover:border-ink group-hover:bg-ink group-hover:text-paper">
          <ArrowUpRight className="size-4" aria-hidden="true" />
        </span>
      </div>
      <h3 className="mt-5 font-display text-[1.55rem] leading-[1.08] tracking-[-0.01em] text-ink">
        {service.name}
      </h3>
      <p className="mt-2.5 flex-1 text-[0.875rem] leading-relaxed text-muted">{service.summary}</p>
      <span className="mt-5 inline-flex items-center gap-1.5 text-[0.75rem] font-semibold text-ink">
        View service
        <span className="transition-transform duration-200 group-hover:translate-x-0.5" aria-hidden="true">
          →
        </span>
      </span>
    </Link>
  )
}
