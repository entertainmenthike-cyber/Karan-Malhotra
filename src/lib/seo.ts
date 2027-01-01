import type { Metadata } from 'next'
import type { Media, Seo, Site } from '@/payload-types'
import { shareArt } from './art'
import { getGlobal } from './data'
import { clip } from './text'
import { absolute, siteUrl } from './url'

type Pic = { art?: string | null; upload?: number | Media | null; alt?: string | null } | null | undefined
const file = (m?: number | Media | null) => (m && typeof m === 'object' ? m : null)

export const shareImage = (site: Site, seo?: Seo | null, pic?: Pic, share?: string) => {
  const up = file(seo?.image) ?? file(pic?.upload)
  if (up) return { url: absolute(up.sizes?.share?.url || up.url || ''), width: up.sizes?.share?.width ?? 1200, height: up.sizes?.share?.height ?? 630, alt: up.alt }
  if (pic?.art && shareArt.has(pic.art)) return { url: absolute(`/a/share/${pic.art}.jpg`), width: 1200, height: 630, alt: pic.alt ?? '' }
  const fallback = file(site.shareImage)
  return { url: absolute(share ? `/a/share/${share}.jpg` : fallback?.sizes?.share?.url || fallback?.url || '/a/share/home.jpg'), width: 1200, height: 630, alt: site.name }
}

type Input = { path: string; title: string; description?: string | null; seo?: Seo | null; pic?: Pic; share?: string; article?: { published?: string | null; modified?: string; section?: string }; suffix?: boolean }

export const describe = ({ title, description, seo, suffix = true }: Pick<Input, 'title' | 'description' | 'seo' | 'suffix'>, site: Site) => ({
  title: seo?.title || (suffix ? `${title} | ${site.name}` : title),
  description: seo?.description || clip(description || site.about || ''),
})

export async function metadata(input: Input): Promise<Metadata> {
  const site = await getGlobal('site')
  const { title, description } = describe(input, site)
  const image = shareImage(site, input.seo, input.pic, input.share)
  const hidden = !site.indexing || input.seo?.noindex
  return {
    metadataBase: new URL(siteUrl),
    title, description,
    // The home page writes its own tag, because Next drops the last slash from that one address.
    alternates: { ...(input.path === '/' ? {} : { canonical: absolute(input.path) }), types: { 'application/rss+xml': [{ url: absolute('/feed.xml'), title: `${site.name}, blog` }] } },
    robots: hidden ? { index: false, follow: true } : { index: true, follow: true, 'max-image-preview': 'large', 'max-snippet': -1, 'max-video-preview': -1 },
    openGraph: {
      siteName: site.name, locale: 'en_IN', title, description, url: absolute(input.path), images: [image],
      ...(input.article
        ? { type: 'article', publishedTime: input.article.published ?? undefined, modifiedTime: input.article.modified, section: input.article.section, authors: [absolute('/about/')] }
        : { type: 'website' }),
    },
    twitter: { card: 'summary_large_image', title, description, images: [image.url] },
  }
}

type Thing = Record<string, unknown>
export const ids = { karan: `${siteUrl}/#karan`, site: `${siteUrl}/#site` }

/** One connected graph per page: the person, the site, this page, its breadcrumbs and whatever is on it. */
export function graph(site: Site, page: { path: string; type?: string; title: string; description: string; crumbs?: [string, string][]; extra?: Thing[]; about?: Thing }) {
  const here = absolute(page.path)
  const nodes: Thing[] = [
    {
      '@type': 'Person', '@id': ids.karan, name: site.name, jobTitle: site.jobTitle, description: site.about, url: `${siteUrl}/`, email: `mailto:${site.email}`,
      address: { '@type': 'PostalAddress', addressLocality: site.city, addressCountry: site.country }, knowsLanguage: site.languages, knowsAbout: site.knowsAbout, sameAs: site.socials?.map((s) => s.url),
    },
    { '@type': 'WebSite', '@id': ids.site, url: `${siteUrl}/`, name: site.name, inLanguage: 'en-IN', publisher: { '@id': ids.karan } },
    ...(page.extra ?? []),
    { '@type': page.type ?? 'WebPage', '@id': `${here}#page`, url: here, name: page.title, description: page.description, isPartOf: { '@id': ids.site }, inLanguage: 'en-IN', ...page.about },
  ]
  if (page.crumbs) nodes.push({
    '@type': 'BreadcrumbList',
    itemListElement: [['Home', '/'] as [string, string], ...page.crumbs].map(([name, path], i) => ({ '@type': 'ListItem', position: i + 1, name, item: absolute(path) })),
  })
  return { '@context': 'https://schema.org', '@graph': nodes }
}
