import type { MetadataRoute } from 'next'
import { getGlobal } from '@/lib/data'
import { siteUrl } from '@/lib/url'

export const revalidate = 1800
export default async function robots(): Promise<MetadataRoute.Robots> {
  const { indexing } = await getGlobal('site')
  // Pages carry their own noindex. Blocking crawling here would stop search engines from seeing it.
  return { rules: { userAgent: '*', allow: ['/', '/api/media/file/'], disallow: ['/admin', '/api/', '/next/'] }, ...(indexing ? { sitemap: `${siteUrl}/sitemap.xml` } : {}) }
}
