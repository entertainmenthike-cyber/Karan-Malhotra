import type { Viewport } from 'next'
import { draftMode } from 'next/headers'
import '@/styles/site.css'
import '@/styles/extra.css'
import '@/styles/screens.css'
import { CookieChoices, Counting } from '@/components/site/Counting'
import { Header } from '@/components/site/Header'
import { LivePreview } from '@/components/site/LivePreview'
import { Motion } from '@/components/site/Motion'
import { PhoneBar } from '@/components/site/PhoneBar'
import { Socials } from '@/components/site/Social'
import { Year } from '@/components/site/Year'
import { getGlobal } from '@/lib/data'

export const viewport: Viewport = { width: 'device-width', initialScale: 1, viewportFit: 'cover', themeColor: '#0A1C17', colorScheme: 'dark' }
// Also picks up posts dated in the future. Publishing refreshes pages straight away.
export const revalidate = 1800

export default async function Layout({ children }: { children: React.ReactNode }) {
  const [site, nav, form, draft] = await Promise.all([getGlobal('site'), getGlobal('navigation'), getGlobal('form-settings'), draftMode()])
  const country = site.country && /^[A-Z]{2}$/i.test(site.country) ? new Intl.DisplayNames('en', { type: 'region' }).of(site.country.toUpperCase()) : null
  const where = site.place || country
  const counts = !draft.isEnabled && Boolean(site.ga4 || site.clarity)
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
        <script dangerouslySetInnerHTML={{ __html: "addEventListener('pagereveal',function(e){if(e.viewTransition)window.kmCame=1})" }} />
        <script defer src="/a/js/motion.min.js?v=3" />
      </head>
      <body>
        <a className="skip" href="#main">Skip to the page</a>
        <div className="pg">
          <Header nav={nav} site={{ name: site.name, socials: site.socials }} />
          <main id="main" tabIndex={-1}>{children}</main>
          <footer className="ft0"><div className="wr ftc"><a href="/" className="d fn">{site.name}</a>
            {Boolean(nav.footerFirst?.length) && <div className="fl">{nav.footerFirst!.map((l) => <a key={l.id} className="fa" href={l.url}>{l.label}</a>)}</div>}
            <Socials items={site.socials} />
            <p className="cpy">© <Year made={Number(new Intl.DateTimeFormat('en', { year: 'numeric', timeZone: 'Asia/Kolkata' }).format(new Date()))} /> {site.name}. All rights reserved.</p>
            <div className="fl lgl">{nav.footerLast?.map((l) => <a key={l.id} className="fa" href={l.url}>{l.label}</a>)}{counts && <CookieChoices />}</div>
            {where && <p className="d cty">{where}</p>}
          </div></footer>
          <PhoneBar label={nav.phoneButton?.label} url={nav.phoneButton?.url} />
        </div>
        {!draft.isEnabled && <Motion />}
        {draft.isEnabled ? <LivePreview /> : counts ? <Counting ga4={site.ga4} clarity={site.clarity} privacy={form.privacy?.url || '/privacy-policy/'} /> : null}
      </body>
    </html>
  )
}
