'use client'
import { usePathname } from 'next/navigation'
import { useEffect, useRef, useState } from 'react'
import type { Navigation, Site } from '@/payload-types'
import { Mark } from './bits'

export function Header({ nav, site }: { nav: Navigation; site: Pick<Site, 'name' | 'socials'> }) {
  const [open, setOpen] = useState(false)
  const path = usePathname()
  const here = (url: string) => (url !== '/' && `${path}/`.startsWith(url) ? 'page' : undefined)
  const button = useRef<HTMLButtonElement>(null)
  useEffect(() => {
    document.documentElement.style.overflow = open ? 'hidden' : ''
    return () => { document.documentElement.style.overflow = '' }
  }, [open])
  useEffect(() => {
    const wide = matchMedia('(min-width: 961px)')
    const close = () => setOpen(false)
    wide.addEventListener('change', close)
    return () => wide.removeEventListener('change', close)
  }, [])
  return (
    <header className="hd" data-head="" {...(open ? { 'data-open': '' } : {})}
      onKeyDown={(e) => { if (e.key === 'Escape' && open) { setOpen(false); button.current?.focus() } }}
      onBlur={(e) => { if (open && e.relatedTarget && !e.currentTarget.contains(e.relatedTarget)) setOpen(false) }}>
      <div className="hi">
        <a href="/" aria-label={`${site.name}, home`} className="hk"><Mark size={34} /></a>
        <nav aria-label="Main" className="nl">
          {nav.main?.map((l) => <a key={l.id} className="nv" href={l.url} aria-current={here(l.url)}>{l.label}</a>)}
          {nav.button?.url && <a className="b nbt" href={nav.button.url} data-ev="cta">{nav.button.label}</a>}
        </nav>
        <button ref={button} type="button" className="mb" aria-expanded={open} aria-controls="menu" onClick={() => setOpen(!open)}>{open ? 'Close' : 'Menu'}</button>
      </div>
      <nav id="menu" aria-label="Menu" className="mo" hidden={!open}>
        {[...(nav.main ?? []), ...(nav.extra ?? [])].map((l) => <a key={l.id} className="mv d" href={l.url} aria-current={here(l.url)}>{l.label}</a>)}
        <div className="mob">
          {nav.phoneButton?.url && <a className="b full" href={nav.phoneButton.url} data-ev="cta">{nav.phoneButton.label}</a>}
          <div className="fl">{site.socials?.map((s) => <a key={s.id} className="fa" href={s.url} rel="me noopener" data-ev="social">{s.label}</a>)}</div>
        </div>
      </nav>
    </header>
  )
}
