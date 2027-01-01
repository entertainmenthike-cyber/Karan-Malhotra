'use client'
import { useEffect } from 'react'

declare global { interface Window { KMMotion?: (root: HTMLElement) => { destroy?: () => void } | void } }

/** Starts the page's movement once React has taken over, so the two never edit the same words at once. */
export function Motion() {
  useEffect(() => {
    let running: ReturnType<NonNullable<Window['KMMotion']>>
    const start = () => { running = window.KMMotion?.(document.body) }
    if (window.KMMotion) start()
    else window.addEventListener('load', start, { once: true })
    // The picture on a clicked card travels to the top of the page it opens.
    const named = (el: Element | null, name: string) => (el as HTMLElement | null)?.style.setProperty('view-transition-name', name)
    const leave = (e: MouseEvent) => {
      const pic = (e.target as Element).closest?.('a.bc')?.querySelector('img')
      if (!pic || e.metaKey || e.ctrlKey || e.shiftKey) return
      document.querySelectorAll('.bc img, [data-cover]').forEach((el) => named(el, 'none'))
      named(pic, 'cover')
    }
    const back = (e: PageTransitionEvent) => { if (e.persisted) { document.querySelectorAll('.bc img').forEach((el) => named(el, 'none')); named(document.querySelector('[data-cover]'), 'cover') } }
    document.addEventListener('click', leave)
    window.addEventListener('pageshow', back)
    return () => { document.removeEventListener('click', leave); window.removeEventListener('pageshow', back); window.removeEventListener('load', start); (running as { destroy?: () => void } | undefined)?.destroy?.() }
  }, [])
  return null
}
