import { useEffect, useMemo, useRef, useState, type FormEvent, type KeyboardEvent } from 'react'
import { useNavigate } from 'react-router-dom'
import { ArrowRight, CornerDownLeft, Search, X } from 'lucide-react'
import { getCategory, getFeaturedServices, searchServices } from '../data/services'
import { cn } from '../lib/utils'

type SearchDialogProps = {
  open: boolean
  onClose: () => void
}

export function SearchDialog({ open, onClose }: SearchDialogProps) {
  const dialogRef = useRef<HTMLDialogElement>(null)
  const inputRef = useRef<HTMLInputElement>(null)
  const [query, setQuery] = useState('')
  const [activeIndex, setActiveIndex] = useState(0)
  const navigate = useNavigate()

  const results = useMemo(
    () => (query.trim() ? searchServices(query).slice(0, 8) : getFeaturedServices(6)),
    [query],
  )

  useEffect(() => {
    const dialog = dialogRef.current
    if (!dialog) return
    if (open && !dialog.open) dialog.showModal()
    if (!open && dialog.open) dialog.close()
  }, [open])

  useEffect(() => {
    if (!open) return
    setQuery('')
    setActiveIndex(0)
    const timer = window.setTimeout(() => inputRef.current?.focus(), 60)
    return () => window.clearTimeout(timer)
  }, [open])

  useEffect(() => {
    setActiveIndex(0)
  }, [query])

  const goToService = (slug: string, category: string) => {
    onClose()
    navigate(`/services/${category}/${slug}`)
  }

  const goToAllResults = () => {
    const term = query.trim()
    onClose()
    navigate(term ? `/search?q=${encodeURIComponent(term)}` : '/services')
  }

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault()
    const selected = results[activeIndex]
    if (selected) {
      goToService(selected.slug, selected.category)
      return
    }
    goToAllResults()
  }

  const handleKeyDown = (event: KeyboardEvent<HTMLInputElement>) => {
    if (event.key === 'ArrowDown') {
      event.preventDefault()
      setActiveIndex((index) => Math.min(index + 1, Math.max(results.length - 1, 0)))
    }
    if (event.key === 'ArrowUp') {
      event.preventDefault()
      setActiveIndex((index) => Math.max(index - 1, 0))
    }
  }

  return (
    <dialog
      ref={dialogRef}
      onClose={onClose}
      onCancel={(event) => {
        event.preventDefault()
        onClose()
      }}
      onClick={(event) => {
        if (event.target === dialogRef.current) onClose()
      }}
      className="m-auto w-[min(44rem,calc(100vw-1.5rem))] max-w-none rounded-[1.5rem] border border-white/80 bg-[#f7f8fa]/92 p-0 text-ink shadow-[0_50px_120px_-50px_rgba(32,36,44,0.55)] backdrop-blur-2xl"
      aria-label="Search services"
    >
      <div className="overflow-hidden rounded-2xl">
        <div className="flex items-center gap-3 border-b border-line px-4 py-3.5 sm:px-5">
          <Search className="size-4 shrink-0 text-muted" aria-hidden="true" />
          <form onSubmit={handleSubmit} className="min-w-0 flex-1" role="search">
            <label htmlFor="site-search" className="sr-only">
              Search all services
            </label>
            <input
              ref={inputRef}
              id="site-search"
              type="search"
              role="combobox"
              aria-expanded="true"
              aria-controls="search-results"
              aria-autocomplete="list"
              aria-activedescendant={
                results[activeIndex] ? `search-result-${results[activeIndex].slug}` : undefined
              }
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              onKeyDown={handleKeyDown}
              placeholder="Search services — try “SEO”, “logo” or “video”"
              autoComplete="off"
              className="w-full bg-transparent text-[0.9375rem] text-ink outline-none placeholder:text-muted"
            />
          </form>
          <button
            type="button"
            onClick={onClose}
            className="glass-chip grid size-8 shrink-0 place-items-center rounded-full text-muted transition-colors hover:border-white hover:text-ink"
            aria-label="Close search"
          >
            <X className="size-4" aria-hidden="true" />
          </button>
        </div>

        <div className="max-h-[58vh] overflow-y-auto px-2 py-2">
          <p className="px-3 pb-2 pt-1 text-[0.625rem] font-semibold uppercase tracking-[0.18em] text-muted">
            {query.trim()
              ? `${results.length} ${results.length === 1 ? 'service' : 'services'} found`
              : 'Popular services'}
          </p>

          {results.length > 0 ? (
            <ul id="search-results" role="listbox" aria-label="Service results">
              {results.map((service, index) => {
                const category = getCategory(service.category)
                return (
                  <li
                    key={service.slug}
                    id={`search-result-${service.slug}`}
                    role="option"
                    aria-selected={index === activeIndex}
                  >
                    <button
                      type="button"
                      onMouseEnter={() => setActiveIndex(index)}
                      onClick={() => goToService(service.slug, service.category)}
                      className={cn(
                        'flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-left transition-colors',
                        index === activeIndex ? 'bg-white/70 shadow-[inset_0_1px_0_rgba(255,255,255,0.9)]' : 'hover:bg-white/60',
                      )}
                    >
                      <span className="min-w-0 flex-1">
                        <span className="block truncate text-[0.875rem] font-semibold text-ink">{service.name}</span>
                        <span className="mt-0.5 block truncate text-xs text-muted">
                          {category?.name} · {service.timeline}
                        </span>
                      </span>
                      <ArrowRight
                        className={cn(
                          'size-4 shrink-0 transition-transform',
                          index === activeIndex ? 'translate-x-0 text-gold-deep' : '-translate-x-1 text-muted',
                        )}
                        aria-hidden="true"
                      />
                    </button>
                  </li>
                )
              })}
            </ul>
          ) : (
            <div className="px-3 py-8 text-center">
              <p className="text-sm font-medium text-ink">No services match “{query}”.</p>
              <p className="mt-1 text-xs text-muted">
                Try a broader term, or browse the full service catalogue.
              </p>
              <button
                type="button"
                onClick={goToAllResults}
                className="mt-4 text-xs font-semibold text-gold-deep underline decoration-gold/40 underline-offset-4 hover:text-ink"
              >
                View all services
              </button>
            </div>
          )}
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-line bg-paper-light px-4 py-3 text-[0.6875rem] text-muted sm:px-5">
          <span className="inline-flex items-center gap-1.5">
            <CornerDownLeft className="size-3" aria-hidden="true" />
            Enter to open · Esc to close
          </span>
          <button
            type="button"
            onClick={goToAllResults}
            className="font-semibold text-ink transition-colors hover:text-gold-deep"
          >
            Search all services →
          </button>
        </div>
      </div>
    </dialog>
  )
}
