import '@/styles/pages/article.css'
import '@/styles/pages/plain.css'
import '@/styles/prose.css'
import { notFound } from 'next/navigation'
import { JsonLd } from '@/components/site/bits'
import { Contents } from '@/components/site/Contents'
import { Rich } from '@/components/site/Rich'
import { getGlobal, getOne, getPublished } from '@/lib/data'
import { forward } from '@/lib/forward'
import { describe, graph, metadata } from '@/lib/seo'
import { headings, richText } from '@/lib/text'

/** Plain pages, forwarded addresses, and everything that does not exist. */
type Props = { params: Promise<{ path: string[] }> }
export const generateStaticParams = async () => (await getPublished('pages')).map(({ slug }) => ({ path: [slug] }))
const find = (path: string[]) => (path.length === 1 ? getOne('pages', decodeURIComponent(path[0])) : null)

export async function generateMetadata({ params }: Props) {
  const p = await find((await params).path)
  if (p) return metadata({ path: `/${p.slug}/`, title: p.title, description: richText(p.body), seo: p.meta })
  const site = await getGlobal('site')
  return { title: `Page not found | ${site.name}`, robots: { index: false, follow: true } }
}

export default async function Plain({ params }: Props) {
  const { path } = await params
  const [p, site] = await Promise.all([find(path), getGlobal('site')])
  if (!p) { await forward(`/${path.map(decodeURIComponent).join('/')}/`); notFound() }
  const here = `/${p.slug}/`
  const parts = headings(p.body)
  const text = <div data-read="" className="prose rd pr0"><Rich data={p.body} />
    {p.signed && <div className="sgn"><img src="/a/art/signature.svg" alt={`Signature of ${site.name}`} width="1046" height="388" loading="lazy" data-in="sign" /><p className="s17"><strong>{site.name}</strong><br /><span className="as">{site.place || site.city}</span></p></div>}</div>
  return (<>
    <JsonLd data={graph(site, { path: here, crumbs: [[p.title, here]], ...describe({ title: p.title, description: richText(p.body), seo: p.meta }, site) })} />
    {parts.length > 3 && <div className="pb" aria-hidden="true"><span data-bar="" /></div>}
    <section className="bb pgs"><div className="wr"><h1 className="h1" style={{ '--s': 'clamp(46px,6.6vw,96px)' } as React.CSSProperties} data-load="title" data-wait="180">{p.title}</h1>
      {p.note && <p className="as s18 mt20" data-load="up" data-wait="420">{p.note}</p>}{parts.length > 3 ? <div className="al alp"><Contents items={parts} />{text}</div> : text}</div></section>
  </>)
}
