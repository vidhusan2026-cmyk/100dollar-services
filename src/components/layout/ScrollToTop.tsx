import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'

export function ScrollToTop() {
  const { pathname, hash } = useLocation()

  useEffect(() => {
    if (!hash) {
      window.scrollTo({ top: 0, left: 0, behavior: 'auto' })
      return
    }

    let cancelled = false
    let attempts = 0
    let timer: number | undefined

    const tryScroll = () => {
      if (cancelled) return
      const target = document.getElementById(hash.slice(1))
      if (target) {
        target.scrollIntoView({ behavior: 'smooth', block: 'start' })
        return
      }
      attempts += 1
      if (attempts < 12) {
        timer = window.setTimeout(tryScroll, 80)
      }
    }

    timer = window.setTimeout(tryScroll, 40)
    return () => {
      cancelled = true
      if (timer) window.clearTimeout(timer)
    }
  }, [pathname, hash])

  return null
}
