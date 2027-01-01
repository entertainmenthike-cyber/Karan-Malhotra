import { withPayload } from '@payloadcms/next/withPayload'
import type { NextConfig } from 'next'

const site = new URL(process.env.NEXT_PUBLIC_SITE_URL || 'https://www.karanmalhotra.in')
const dev = process.env.NODE_ENV !== 'production'
const csp = (o: Record<string, string>) => Object.entries(o).map(([k, v]) => `${k} ${v}`.trim()).join('; ')
const shared = { 'default-src': "'self'", 'style-src': "'self' 'unsafe-inline'", 'font-src': "'self' data:", 'media-src': "'self'", 'frame-ancestors': "'self'", 'base-uri': "'self'", 'form-action': "'self'", 'object-src': "'none'" }
const evalDev = dev ? " 'unsafe-eval'" : ''
const blob = 'https://*.public.blob.vercel-storage.com'

const website = csp({
  ...shared,
  'script-src': `'self' 'unsafe-inline'${evalDev} https://www.googletagmanager.com https://*.clarity.ms`,
  'img-src': `'self' data: https://i.ytimg.com ${blob} https://*.google-analytics.com https://*.googletagmanager.com https://*.clarity.ms https://c.bing.com`,
  'connect-src': "'self' https://*.google-analytics.com https://*.analytics.google.com https://*.googletagmanager.com https://*.clarity.ms",
  'frame-src': 'https://www.youtube-nocookie.com',
})
const admin = csp({
  ...shared,
  'script-src': `'self' 'unsafe-inline'${evalDev}`,
  'img-src': `'self' data: blob: ${blob}`,
  'connect-src': `'self' ${blob} https://vercel.com https://blob.vercel-storage.com`,
  'worker-src': "'self' blob:",
  'frame-src': "'self'",
})

const config: NextConfig = {
  poweredByHeader: false,
  // Pages end in a slash, but the dashboard and its API must not, so src/proxy.ts adds it.
  skipTrailingSlashRedirect: true,
  headers: async () => [
    { source: '/:path*', headers: [
      { key: 'Content-Security-Policy', value: website },
      { key: 'Strict-Transport-Security', value: 'max-age=31536000' },
      { key: 'X-Content-Type-Options', value: 'nosniff' },
      { key: 'X-Frame-Options', value: 'SAMEORIGIN' },
      { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
      { key: 'Cross-Origin-Opener-Policy', value: 'same-origin-allow-popups' },
      { key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=(), payment=(), usb=()' },
    ] },
    { source: '/admin/:path*', headers: [{ key: 'Content-Security-Policy', value: admin }, { key: 'X-Robots-Tag', value: 'noindex, nofollow' }, { key: 'Referrer-Policy', value: 'same-origin' }] },
    // Pictures uploaded in the dashboard may appear in image search. Nothing else under /api/ may.
    ...['/api/((?!media/file/).*)', '/next/:path*'].map((source) => ({ source, headers: [{ key: 'X-Robots-Tag', value: 'noindex, nofollow' }] })),
    // Kept for half a year. When a file here changes, give it a new name, or a new ?v= where it is used.
    { source: '/a/:path*', headers: [{ key: 'Cache-Control', value: 'public, max-age=15552000' }] },
    { source: '/a/fonts/:path*', headers: [{ key: 'Cache-Control', value: 'public, max-age=31536000, immutable' }] },
    // The live site is open to every search engine and AI crawler. Test copies of it, one per deployment, are not.
    { source: '/:path*', missing: [site.host, 'karanmalhotra.vercel.app'].map((value) => ({ type: 'host' as const, value })), headers: [{ key: 'X-Robots-Tag', value: 'noindex, nofollow' }] },
  ],
}

const built = withPayload(config, { devBundleServerPackages: false })

export default {
  ...built,
  // Payload asks Chrome for its dark mode setting on every page, and Chrome then loads the page twice. Only the dashboard needs it.
  headers: async () => (await built.headers!()).map((rule) => (rule.headers.some((h) => h.key === 'Critical-CH') ? { ...rule, source: '/admin/:path*' } : rule)),
} satisfies NextConfig
