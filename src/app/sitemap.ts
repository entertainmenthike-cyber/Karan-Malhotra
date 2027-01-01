import type { MetadataRoute } from 'next'
import type { Category } from '@/payload-types'
import { doc, getAll, getCategories, getGlobal } from '@/lib/data'
import { shareImage } from '@/lib/seo'
import { absolute } from '@/lib/url'

export const revalidate = 1800
type Entry = { updatedAt?: string | null; meta?: { noindex?: boolean | null } | null }
const latest = (...d: (string | null | undefined)[]) => d.filter((x): x is string => Boolean(x)).sort().at(-1)

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const g = await Promise.all((['home', 'about', 'capabilities', 'work-page', 'blog-page', 'media-page', 'lab-page', 'contact-page', 'books-page'] as const).map((s) => getGlobal(s)))
  const [posts, press, projects, pages, topics, site] = await Promise.all([getAll('posts'), getAll('press'), getAll('projects'), getAll('pages'), getCategories(), getGlobal('site')])
  if (!site.indexing) return []
  const row = (path: string, e: Entry, modified?: string, images?: string[]) => (e.meta?.noindex ? [] : [{ url: absolute(path), lastModified: modified ?? e.updatedAt ?? undefined, images }])
  const [home, about, cap, work, blog, media, lab, contact, books] = g
  return [
    ...row('/', home, latest(home.updatedAt, posts[0]?.updatedAt)), ...row('/about/', about), ...row('/capabilities/', cap),
    ...row('/work/', work, latest(work.updatedAt, ...projects.map((p) => p.updatedAt))), ...projects.filter((p) => p.hasStory).flatMap((p) => row(`/work/${p.slug}/`, p, undefined, [shareImage(site, p.meta, p.cover).url])),
    ...row('/blog/', blog, latest(blog.updatedAt, ...posts.map((p) => p.updatedAt))), ...posts.flatMap((p) => row(`/blog/${p.slug}/`, p, undefined, [shareImage(site, p.meta, p.cover).url])),
    ...topics.flatMap((t) => { const own = posts.filter((p) => doc<Category>(p.category)?.id === t.id); return own.length ? row(`/blog/category/${t.slug}/`, t, latest(t.updatedAt, ...own.map((p) => p.updatedAt))) : [] }),
    ...row('/media/', media, latest(media.updatedAt, ...press.map((p) => p.updatedAt))), ...press.filter((p) => p.opens === 'page').flatMap((p) => row(`/media/${p.slug}/`, p)),
    ...row('/lab/', lab), ...row('/books/', books), ...row('/contact/', contact), ...pages.flatMap((p) => row(`/${p.slug}/`, p)),
  ]
}
