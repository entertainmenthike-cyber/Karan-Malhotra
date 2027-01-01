import '@/styles/pages/media.css'
import { Go, H2, JsonLd, Picture, Top } from '@/components/site/bits'
import { getAll, getGlobal } from '@/lib/data'
import { describe, graph, metadata } from '@/lib/seo'

export async function generateMetadata() {
  const page = await getGlobal('media-page')
  return metadata({ path: '/media/', title: page.title, description: page.text, seo: page.meta, pic: page.image })
}

export default async function MediaIndex() {
  const [page, site, items] = await Promise.all([getGlobal('media-page'), getGlobal('site'), getAll('press')])
  const { stage } = page
  return (<>
    <JsonLd data={graph(site, { path: '/media/', type: 'CollectionPage', crumbs: [['Media', '/media/']], ...describe({ title: page.title, description: page.text, seo: page.meta }, site) })} />
    <Top page={page} className="md" narrow w18 />
    {items.length > 0 && <section className="bb sp"><div className="wr"><ul className="mg">
      {items.map((m, i) => {
        const here = m.opens === 'page'
        return <li key={m.id} data-in="up" data-i={i % 3}><a href={here ? `/media/${m.slug}/` : m.url || '/media/'} className="bc h" rel={here ? undefined : 'noopener'} data-ev="media">
          <span className="bi"><Picture pic={m.cover} /></span><span className="bt"><span className="bh d">{m.title}</span>{m.outlet && <span className="mds">{m.outlet}</span>}<span className="cat y s17 mt8">{m.action || (here ? 'Read the article' : 'See it there')}</span></span></a></li>
      })}</ul></div></section>}
    {stage?.title && <section className="on yy sp"><div className="wr two ts"><div className="col20 afs"><H2 className="n">{stage.title}</H2><p className="p n">{stage.text}</p><Go link={stage.button} className="b dark" /></div>
      <ul className="tps">{stage.topics?.map((t, i) => <li key={t.id} className="d" data-in="up" data-i={i}>{t.text}</li>)}</ul></div></section>}
  </>)
}
