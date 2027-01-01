/** The one final address. Every page, the sitemap and the feed are built from it. */
export const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL || 'https://www.karanmalhotra.in').replace(/\/+$/, '')
export const absolute = (path: string) => (/^https?:/.test(path) ? path : `${siteUrl}${path.startsWith('/') ? '' : '/'}${path}`)

/** The address Vercel gives the project. It works before the real domain does. */
export const vercelUrl = 'https://karanmalhotra.vercel.app'

/** Where this copy is actually running. Used for links that must work today, like password resets. */
export const runningUrl = () => {
  const live = process.env.VERCEL_ENV === 'production' ? process.env.VERCEL_PROJECT_PRODUCTION_URL : process.env.VERCEL_URL
  return live ? `https://${live}` : 'http://localhost:3000'
}
export const isSafeHref = (v: string) => /^(\/(?!\/)|#|https?:\/\/|mailto:|tel:)/i.test(v.trim())
