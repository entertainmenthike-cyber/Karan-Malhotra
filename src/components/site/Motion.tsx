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
    return () => { window.removeEventListener('load', start); (running as { destroy?: () => void } | undefined)?.destroy?.() }
  }, [])
  return null
}
