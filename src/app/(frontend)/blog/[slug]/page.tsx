import { notFound } from 'next/navigation'
import type { Category, Post } from '@/payload-types'
import { Article } from '@/components/site/Article'
import { JsonLd } from '@/components/site/bits'
import { postCard } from '@/lib/cards'
import { doc, getAll, getGlobal, getOne, getPublished } from '@/lib/data'
import { forward } from '@/lib/forward'
import { describe, graph, ids, metadata, shareImage } from '@/lib/seo'
import { minutes, richText, words } from '@/lib/text'
import { absolute } from '@/lib/url'

type Props = { params: Promise<{ slug: string }> }
export const generateStaticParams = async () => (await getPublished('posts')).map(({ slug }) => ({ slug }))

export async function generateMetadata({ params }: Props) {
  const p = await getOne('posts', (await params).slug)
  if (!p) return {}
  return metadata({ path: `/blog/${p.slug}/`, title: p.title, description: p.dek || richText(p.body), seo: p.meta, pic: p.cover, article: { published: p.publishedAt, modified: p.updatedAt, section: doc<Category>(p.category)?.title } })
}

export default async function BlogPost({ params }: Props) {
  const { slug } = await params
  const [p, site, page, every] = await Promise.all([getOne('posts', slug), getGlobal('site'), getGlobal('blog-page'), getAll('posts')])
  if (!p) { await forward(`/blog/${slug}/`); notFound() }
  const path = `/blog/${p.slug}/`
  const topic = doc<Category>(p.category)
  const text = describe({ title: p.title, description: p.dek || richText(p.body), seo: p.meta }, site)
  const picked = (p.related ?? []).map((r) => doc<Post>(r)).filter((r): r is Post => r !== null && every.some((e) => e.id === r.id))
  const near = (e: Post) => (doc<Category>(e.category)?.id === topic?.id ? 0 : 1)
  const byTopic = every.filter((e) => e.id !== p.id).sort((a, b) => near(a) - near(b))
  const related = (picked.length ? picked : byTopic).slice(0, 3).map(postCard)
  const post = {
    '@type': 'BlogPosting', '@id': `${absolute(path)}#post`, headline: p.title, description: text.description, datePublished: p.publishedAt, dateModified: p.updatedAt,
    author: { '@id': ids.karan }, publisher: { '@id': ids.karan }, image: shareImage(site, p.meta, p.cover).url, mainEntityOfPage: { '@id': `${absolute(path)}#page` }, articleSection: topic?.title, wordCount: words(p.body), timeRequired: `PT${minutes(p.body)}M`, inLanguage: 'en-IN',
  }
  return (<>
    <JsonLd data={graph(site, { path, crumbs: [['Blog', '/blog/'], [p.title, path]], extra: [post], ...text })} />
    <Article site={site} path={path} title={p.title} dek={p.dek} date={p.publishedAt} cover={p.cover} body={p.body} note={page.authorNote || site.about}
      crumbs={[['Blog', '/blog/'], ...(topic ? [[topic.title, `/blog/category/${topic.slug}/`] as [string, string]] : [])]}
      related={{ title: page.relatedTitle, cards: related }} closing={p.closingTitle ? { title: p.closingTitle, link: p.closing } : { title: page.strip?.title, link: page.strip?.button }} />
  </>)
}
