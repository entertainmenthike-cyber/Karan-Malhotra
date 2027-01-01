'use client'
import { useEffect, useState } from 'react'

declare global { interface Window { gtag?: (...a: unknown[]) => void; dataLayer?: unknown[]; clarity?: ((...a: unknown[]) => void) & { q?: unknown[] } } }
const add = (src: string) => { const s = document.createElement('script'); s.async = true; s.src = src; document.head.append(s) }
const ASK = 'km-ask'
const said = () => { try { return localStorage.getItem('km_ok') } catch { return null } }

/** In the footer, so a yes is as easy to take back as it was to give. */
export const CookieChoices = () => <button type="button" className="fa cch" onClick={() => dispatchEvent(new Event(ASK))}>Cookie choices</button>

/** Removes what Google Analytics and Clarity stored, on this address and the domain above it. */
function forget() {
  const parts = location.hostname.split('.')
  const hosts = ['', ...parts.map((_, i) => `;domain=.${parts.slice(i).join('.')}`)]
  for (const name of document.cookie.split('; ').map((c) => c.split('=')[0])) {
    if (/^(_ga|_gid|_gat|_clck|_clsk)/.test(name)) hosts.forEach((h) => { document.cookie = `${name}=;path=/;max-age=0${h}` })
  }
}

/** The cookie question. Nothing from Google or Microsoft loads before a yes. */
export function Counting({ ga4, clarity, privacy }: { ga4?: string | null; clarity?: string | null; privacy: string }) {
  const [ask, setAsk] = useState(false)
  const start = () => {
    if (ga4 && !window.gtag) {
      window.dataLayer = window.dataLayer || []
      window.gtag = function () { window.dataLayer!.push(arguments) }
      window.gtag('js', new Date()); window.gtag('config', ga4, { allow_google_signals: false, allow_ad_personalization_signals: false })
      add(`https://www.googletagmanager.com/gtag/js?id=${ga4}`)
    }
    if (clarity && !window.clarity) {
      const c = ((...a: unknown[]) => { (c.q = c.q || []).push(a) }) as NonNullable<Window['clarity']>
      window.clarity = c
      c('consentv2', { ad_Storage: 'denied', analytics_Storage: 'granted' })
      add(`https://www.clarity.ms/tag/${clarity}`)
    }
  }
  useEffect(() => {
    const before = said()
    if (before === 'yes') start()
    // A browser set to refuse tracking has already answered, so it is not asked.
    const refused = (navigator as { globalPrivacyControl?: boolean }).globalPrivacyControl || navigator.doNotTrack === '1'
    const wait = before || refused ? 0 : window.setTimeout(() => setAsk(true), 2500)
    const again = () => setAsk(true)
    const clicks = (e: MouseEvent) => {
      const el = (e.target as Element).closest?.<HTMLAnchorElement>('[data-ev]')
      if (el) window.gtag?.('event', `${el.dataset.ev}_click`, { label: (el.textContent || '').trim().slice(0, 60), url: el.href || '' })
    }
    addEventListener(ASK, again)
    document.addEventListener('click', clicks)
    return () => { clearTimeout(wait); removeEventListener(ASK, again); document.removeEventListener('click', clicks) }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])
  if (!ask) return null
  const answer = (v: 'yes' | 'no') => () => {
    try { localStorage.setItem('km_ok', v) } catch { /* private mode */ }
    setAsk(false)
    if (v === 'yes') start()
    else if (window.gtag || window.clarity) { forget(); location.reload() }
  }
  const tools = [ga4 && 'Google Analytics', clarity && 'Microsoft Clarity'].filter(Boolean)
  return (
    <section className="cns on" aria-labelledby="cns">
      <h2 id="cns">Help me make this better?</h2>
      <p>Cookies from {tools.join(' and ')} show me which pages people enjoy and where they get stuck. <a href={privacy}>Read more</a></p>
      <div><button type="button" className="b dark" onClick={answer('yes')}>Yes, happy to</button><button type="button" className="b no" onClick={answer('no')}>No thanks</button></div>
    </section>
  )
}
