import '@/styles/pages/books.css'
import type { Media } from '@/payload-types'
import { H2, JsonLd, Strip } from '@/components/site/bits'
import { doc, getGlobal } from '@/lib/data'
import { describe, graph, metadata } from '@/lib/seo'

export async function generateMetadata() {
  const page = await getGlobal('books-page')
  return metadata({ path: '/books/', title: page.title, description: page.text, seo: page.meta })
}

/** The books I recommend, face out, as a shop would stand them. */
export default async function Books() {
  const [page, site] = await Promise.all([getGlobal('books-page'), getGlobal('site')])
  const shelves = (page.shelves ?? []).filter((s) => s.books?.length)
  const all = shelves.flatMap((s) => s.books!)
  const list = { '@type': 'ItemList', itemListElement: all.map((b, i) => ({ '@type': 'ListItem', position: i + 1, item: { '@type': 'Book', name: b.title, author: b.author.split(/\s*(?:,|&|\band\b)\s*/).map((name) => ({ '@type': 'Person', name })) } })) }
  return (<>
    <JsonLd data={graph(site, { path: '/books/', type: 'CollectionPage', crumbs: [['Books', '/books/']], about: { mainEntity: list }, ...describe({ title: page.title, description: page.text, seo: page.meta }, site) })} />
    <section className="bks"><div className="wr bkh">
      <div className="bkt"><h1 className="h1" style={{ '--s': 'clamp(46px,6.2vw,92px)' } as React.CSSProperties} data-load="title" data-wait="180">{page.title}</h1>{page.text && <p className="p lead" data-load="up" data-wait="420">{page.text}</p>}</div>
      <img src="/a/art/bookshop.svg" alt="" className="bkp" width="928" height="664" data-lit="" />
    </div></section>
    {shelves.map((s, n) => (
      <section key={s.id ?? n} className={`${n % 2 ? 'nn' : 'bb'} sp`}><div className="wr"><H2 mb={56}>{s.title}</H2>
        <ul className="bkl">{s.books!.map((b, i) => {
          const cover = doc<Media>(b.cover)
          const book = <span className={`bk k${i % 4}`}><span className="bkc">{cover?.url ? <img src={cover.sizes?.small?.url ?? cover.url} alt="" width="232" height="348" loading="lazy" /> : <span className="bkd" aria-hidden="true"><span className="d">{b.title}</span><span>{b.author}</span></span>}</span></span>
          return <li key={b.id ?? i} data-in="up" data-i={i}>{book}<div className="bkw"><h3 className="h3">{b.url ? <a href={b.url} rel="noopener" data-ev="outbound">{b.title}</a> : b.title}</h3><p className="as s18">{b.author}</p>{b.note && <p className="s18">{b.note}</p>}</div></li>
        })}</ul></div></section>
    ))}
    <Strip title={page.strip?.title} link={page.strip?.button} />
  </>)
}
