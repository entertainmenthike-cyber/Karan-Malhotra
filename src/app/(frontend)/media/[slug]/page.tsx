import { notFound } from 'next/navigation'
import { Article } from '@/components/site/Article'
import { JsonLd } from '@/components/site/bits'
import { getGlobal, getOne, getPublished } from '@/lib/data'
import { forward } from '@/lib/forward'
import { describe, graph, ids, metadata, shareImage } from '@/lib/seo'
import { richText, words } from '@/lib/text'
import { absolute } from '@/lib/url'

type Props = { params: Promise<{ slug: string }> }
export const generateStaticParams = async () => (await getPublished('press')).filter((m) => m.opens === 'page').map(({ slug }) => ({ slug }))
const find = async (slug: string) => { const m = await getOne('press', slug); return m?.opens === 'page' ? m : null }

export async function generateMetadata({ params }: Props) {
  const m = await find((await params).slug)
  return m ? metadata({ path: `/media/${m.slug}/`, title: m.title, description: m.dek || richText(m.body), seo: m.meta, pic: m.cover, article: { published: m.publishedAt, modified: m.updatedAt, section: 'Media' } }) : {}
}

export default async function MediaArticle({ params }: Props) {
  const { slug } = await params
  const [m, site, blog] = await Promise.all([find(slug), getGlobal('site'), getGlobal('blog-page')])
  if (!m) { await forward(`/media/${slug}/`); notFound() }
  const path = `/media/${m.slug}/`
  const text = describe({ title: m.title, description: m.dek || richText(m.body), seo: m.meta }, site)
  const article = {
    '@type': 'Article', '@id': `${absolute(path)}#article`, headline: m.title, description: text.description, datePublished: m.publishedAt, dateModified: m.updatedAt, author: { '@id': ids.karan },
    publisher: { '@id': ids.karan }, image: shareImage(site, m.meta, m.cover).url, mainEntityOfPage: { '@id': `${absolute(path)}#page` }, wordCount: words(m.body), inLanguage: 'en-IN', isBasedOn: m.url || undefined,
  }
  return (<>
    <JsonLd data={graph(site, { path, crumbs: [['Media', '/media/'], [m.title, path]], extra: [article], ...text })} />
    <Article site={site} path={path} title={m.title} dek={m.dek} date={m.publishedAt} cover={m.cover} body={m.body} crumbs={[['Media', '/media/']]} note={blog.authorNote || site.about}
      source={m.url ? { label: m.outlet || 'the original', url: m.url } : undefined} closing={{ title: blog.strip?.title, link: blog.strip?.button }} />
  </>)
}
