'use client'
import { useEffect, useState } from 'react'

declare global { interface Window { gtag?: (...a: unknown[]) => void; dataLayer?: unknown[]; clarity?: ((...a: unknown[]) => void) & { q?: unknown[] } } }
const add = (src: string) => { const s = document.createElement('script'); s.async = true; s.src = src; document.head.append(s) }

/** Asks first. Nothing from Google or Microsoft loads before a yes. */
export function Counting({ ga4, clarity, privacy }: { ga4?: string | null; clarity?: string | null; privacy: string }) {
  const [ask, setAsk] = useState(false)
  const start = () => {
    if (ga4) {
      window.dataLayer = window.dataLayer || []
      window.gtag = function () { window.dataLayer!.push(arguments) }
      window.gtag('js', new Date()); window.gtag('config', ga4, { allow_google_signals: false, allow_ad_personalization_signals: false })
      add(`https://www.googletagmanager.com/gtag/js?id=${ga4}`)
    }
    if (clarity) {
      const c = ((...a: unknown[]) => { (c.q = c.q || []).push(a) }) as NonNullable<Window['clarity']>
      window.clarity = window.clarity || c
      add(`https://www.clarity.ms/tag/${clarity}`)
    }
  }
  useEffect(() => {
    if ((navigator as { globalPrivacyControl?: boolean }).globalPrivacyControl || navigator.doNotTrack === '1') return
    let said: string | null = null
    try { said = localStorage.getItem('km_ok') } catch { /* private mode */ }
    if (said === 'yes') start()
    const wait = said ? 0 : window.setTimeout(() => setAsk(true), 6000)
    const clicks = (e: MouseEvent) => {
      const el = (e.target as Element).closest?.<HTMLAnchorElement>('[data-ev]')
      if (el) window.gtag?.('event', `${el.dataset.ev}_click`, { label: (el.textContent || '').trim().slice(0, 60), url: el.href || '' })
    }
    document.addEventListener('click', clicks)
    return () => { clearTimeout(wait); document.removeEventListener('click', clicks) }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])
  if (!ask) return null
  const answer = (v: 'yes' | 'no') => () => { try { localStorage.setItem('km_ok', v) } catch { /* private mode */ } setAsk(false); if (v === 'yes') start() }
  return (
    <section className="cns on" aria-label="Your choice">
      <p>May I count this visit? It uses {[ga4 && 'Google Analytics', clarity && 'Microsoft Clarity'].filter(Boolean).join(' and ')}, which set cookies. <a href={privacy}>How it works</a></p>
      <div><button type="button" className="b dark" onClick={answer('yes')}>Yes, count me</button><button type="button" className="b no" onClick={answer('no')}>No thanks</button></div>
    </section>
  )
}
