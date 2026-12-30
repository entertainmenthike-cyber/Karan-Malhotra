'use client'
import { usePathname } from 'next/navigation'

/** The button that stays in reach on phones, on the pages where people decide. */
export function PhoneBar({ label, url }: { label?: string | null; url?: string | null }) {
  const path = usePathname()
  if (!label || !url || !/^\/(capabilities|work\/[^/]+)\/?$/.test(path)) return null
  return <aside className="sb" aria-label="Get in touch"><a className="b full" href={url} data-ev="cta">{label}</a></aside>
}
