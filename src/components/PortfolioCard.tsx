import { ArrowUpRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import type { PortfolioProject } from '../data/portfolio'
import { PortfolioVisual } from './PortfolioVisual'
import { cn } from '../lib/utils'

type PortfolioCardProps = {
  project: PortfolioProject
  compact?: boolean
}

export function PortfolioCard({ project, compact = false }: PortfolioCardProps) {
  return (
    <article className="card-hover group flex h-full flex-col overflow-hidden rounded-2xl glass-panel">
      <div className="relative aspect-[4/3] overflow-hidden border-b border-line">
        {project.image ? (
          <img
            src={project.image}
            alt={project.imageAlt ?? project.title}
            loading="lazy"
            decoding="async"
            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.02]"
          />
        ) : (
          <PortfolioVisual project={project} />
        )}
        <span
          className={cn(
            'absolute left-3 top-3 rounded-full px-2.5 py-1 text-[0.6rem] font-semibold uppercase tracking-[0.14em] shadow-sm',
            project.type === 'Demo concept'
              ? 'bg-paper/95 text-demo'
              : 'bg-[#e4efe7] text-[#245338]',
          )}
        >
          {project.type}
        </span>
      </div>

      <div className="flex flex-1 flex-col p-5 sm:p-6">
        <div className="flex items-center justify-between gap-3 text-[0.625rem] font-semibold uppercase tracking-[0.15em] text-muted">
          <span>{project.category}</span>
          <span>{project.year}</span>
        </div>
        <h3 className="mt-3 font-display text-[1.65rem] leading-[1.08] text-ink">{project.title}</h3>
        {!compact && <p className="mt-2 text-[0.875rem] leading-relaxed text-muted">{project.summary}</p>}
        <div className="mt-4 flex flex-wrap gap-1.5">
          {project.scope.map((item) => (
            <span
              key={item}
              className="glass-chip rounded-full px-2.5 py-1 text-[0.65rem] text-muted"
            >
              {item}
            </span>
          ))}
        </div>
        <div className="mt-auto pt-5">
          {project.disclosure && (
            <p className="border-t border-line pt-3 text-[0.625rem] uppercase tracking-[0.12em] text-muted">
              {project.disclosure}
            </p>
          )}
          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-3 inline-flex items-center gap-1.5 text-xs font-semibold text-gold-deep hover:text-ink"
            >
              View live project
              <ArrowUpRight className="size-3.5" aria-hidden="true" />
            </a>
          )}
        </div>
      </div>
    </article>
  )
}

export function PortfolioLinkCard({ project }: { project: PortfolioProject }) {
  return (
    <Link to="/portfolio" className="block h-full">
      <PortfolioCard project={project} compact />
    </Link>
  )
}
