import { useEffect, useState } from 'react'
import { ArrowUp } from 'lucide-react'
import { whatsappLink } from '../../config/site'
import { WhatsAppIcon } from '../icons/WhatsAppIcon'

export function FloatingActions() {
  const [showTop, setShowTop] = useState(false)

  useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > 600)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <div className="pointer-events-none fixed bottom-4 right-4 z-40 flex flex-col items-end gap-3 sm:bottom-6 sm:right-6">
      {showTop && (
        <button
          type="button"
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          className="glass-chip animate-fade pointer-events-auto grid size-10 place-items-center rounded-full text-ink transition-all hover:-translate-y-0.5 hover:border-white hover:bg-white/80 sm:size-11"
          aria-label="Back to top"
        >
          <ArrowUp className="size-4" aria-hidden="true" />
        </button>
      )}

      <a
        href={whatsappLink()}
        target="_blank"
        rel="noopener noreferrer"
        className="group pointer-events-auto relative inline-flex size-12 items-center justify-center rounded-full border border-white/80 bg-white/70 text-[#1f8a4c] shadow-[inset_0_1px_0_rgba(255,255,255,0.95),0_18px_40px_-18px_rgba(32,36,44,0.4)] backdrop-blur-xl transition-transform hover:scale-105 hover:bg-white/90 active:scale-95 sm:size-14"
        aria-label="Open WhatsApp to message 100 Dollar Services"
      >
        <WhatsAppIcon className="size-6 sm:size-7" />
        <span className="pointer-events-none absolute right-full mr-3 hidden whitespace-nowrap rounded-full border border-white/15 bg-[#20242c] px-3 py-1.5 text-[0.6875rem] font-medium text-paper opacity-0 shadow-lg transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100 sm:block">
          Message us on WhatsApp
        </span>
      </a>
    </div>
  )
}
