import { getAll, getGlobal } from '@/lib/data'
import { describe } from '@/lib/seo'
import { richText } from '@/lib/text'
import { absolute, siteUrl } from '@/lib/url'

export const dynamic = 'force-static'
export const revalidate = 1800
const x = (s: string) => s.replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`)

export async function GET() {
  const [posts, site, blog] = await Promise.all([getAll('posts'), getGlobal('site'), getGlobal('blog-page')])
  const items = posts.slice(0, 30).map((p) => `<item><title>${x(p.title)}</title><link>${absolute(`/blog/${p.slug}/`)}</link><guid isPermaLink="true">${absolute(`/blog/${p.slug}/`)}</guid>${p.publishedAt ? `<pubDate>${new Date(p.publishedAt).toUTCString()}</pubDate>` : ''}<description>${x(describe({ title: p.title, description: p.dek || richText(p.body), seo: p.meta }, site).description)}</description></item>`)
  return new Response(`<?xml version="1.0" encoding="UTF-8"?>\n<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom"><channel><title>${x(`${site.name}, blog`)}</title><link>${siteUrl}/blog/</link><atom:link href="${siteUrl}/feed.xml" rel="self" type="application/rss+xml"/><description>${x(blog.text || site.about || '')}</description><language>en-IN</language>${items.join('')}</channel></rss>`,
    { headers: { 'Content-Type': 'application/rss+xml; charset=utf-8' } })
}
