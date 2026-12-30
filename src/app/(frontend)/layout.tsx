import type { Viewport } from 'next'
import { draftMode } from 'next/headers'
import '@/styles/site.css'
import '@/styles/extra.css'
import '@/styles/screens.css'
import { Counting } from '@/components/site/Counting'
import { Header } from '@/components/site/Header'
import { LivePreview } from '@/components/site/LivePreview'
import { Motion } from '@/components/site/Motion'
import { PhoneBar } from '@/components/site/PhoneBar'
import { getGlobal } from '@/lib/data'

export const viewport: Viewport = { width: 'device-width', initialScale: 1, viewportFit: 'cover', themeColor: '#0A1C17', colorScheme: 'dark' }
// Also picks up posts dated in the future. Publishing refreshes pages straight away.
export const revalidate = 1800

export default async function Layout({ children }: { children: React.ReactNode }) {
  const [site, nav, form, draft] = await Promise.all([getGlobal('site'), getGlobal('navigation'), getGlobal('form-settings'), draftMode()])
  return (
    <html lang="en-IN">
      <head>
        <link rel="preload" href="/a/fonts/rozha.woff2" as="font" type="font/woff2" crossOrigin="" />
        <link rel="preload" href="/a/fonts/anek.woff2" as="font" type="font/woff2" crossOrigin="" />
        <link rel="icon" href="/a/icons/favicon.svg" type="image/svg+xml" />
        <link rel="icon" href="/a/icons/favicon.ico" sizes="32x32" />
        <link rel="apple-touch-icon" href="/a/icons/apple-touch-icon.png" />
        <link rel="manifest" href="/a/icons/site.webmanifest" />
        {site.googleVerification && <meta name="google-site-verification" content={site.googleVerification} />}
        {site.bingVerification && <meta name="msvalidate.01" content={site.bingVerification} />}
        <script defer src="/a/js/motion.min.js" />
      </head>
      <body>
        <a className="skip" href="#main">Skip to the page</a>
        <div className="pg">
          <Header nav={nav} site={{ name: site.name, socials: site.socials }} />
          <main id="main" tabIndex={-1}>{children}</main>
          <footer className="ft0"><div className="wr"><div className="ff"><a href="/" className="d fn">{site.name}</a>
            <div className="fl">
              {nav.footerFirst?.map((l) => <a key={l.id} className="fa" href={l.url}>{l.label}</a>)}
              {site.socials?.map((l) => <a key={l.id} className="fa" href={l.url} rel="me noopener" data-ev="social">{l.label}</a>)}
              {nav.footerLast?.map((l) => <a key={l.id} className="fa" href={l.url}>{l.label}</a>)}
            </div></div></div></footer>
          <PhoneBar label={nav.phoneButton?.label} url={nav.phoneButton?.url} />
        </div>
        {!draft.isEnabled && <Motion />}
        {draft.isEnabled ? <LivePreview /> : (site.ga4 || site.clarity) ? <Counting ga4={site.ga4} clarity={site.clarity} privacy={form.privacy?.url || '/privacy/'} /> : null}
      </body>
    </html>
  )
}
