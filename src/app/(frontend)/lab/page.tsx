import '@/styles/pages/lab.css'
import { Go, JsonLd, Picture, Strip } from '@/components/site/bits'
import { getGlobal } from '@/lib/data'
import { describe, graph, metadata } from '@/lib/seo'

const s = (v: string) => ({ '--s': v }) as React.CSSProperties
export async function generateMetadata() {
  const page = await getGlobal('lab-page')
  return metadata({ path: '/lab/', title: page.title, description: page.text, seo: page.meta, share: 'lab' })
}

export default async function Lab() {
  const [page, site] = await Promise.all([getGlobal('lab-page'), getGlobal('site')])
  return (<>
    <JsonLd data={graph(site, { path: '/lab/', type: 'CollectionPage', crumbs: [[page.title, '/lab/']], ...describe({ title: page.title, description: page.text, seo: page.meta }, site) })} />
    <section className="lb"><div className="ls" aria-hidden="true"><img src="/a/art/lab_sky.svg" alt="" width="1440" height="720" /><img src="/a/art/record.svg" alt="" width="410" height="410" className="rc" data-spin="" /><img src="/a/art/lab_front.svg" alt="" width="1440" height="720" /></div><span className="bm" data-beam="" aria-hidden="true" />
      <div className="wr"><div className="lt lt1"><h1 className="h1" style={s('clamp(72px,11vw,164px)')} data-load="title" data-wait="180">{page.title}</h1><p className="p lead0" data-load="up" data-wait="420">{page.text}</p><Go link={page.button} /></div></div></section>
    <section className="gg sp"><div className="wr"><ul className="les">
      {page.items?.map((x, i) => <li key={x.id} data-in="up" className={`le${i % 2 ? ' fl2' : ''}`}><div className="bi" data-in="lights" data-i="3"><Picture pic={x.image} /></div>
        <div className="col12"><span className="cat y s17">{x.kind}</span><h2 className="h2" style={s('clamp(30px,3.2vw,46px)')}>{x.title}</h2><p className="p s19">{x.text}</p>{x.verdict && <span className="vdt">{x.verdict}</span>}<Go link={x.link} className="lk h" /></div></li>)}</ul></div></section>
    <Strip title={page.strip?.title} link={page.strip?.button} />
  </>)
}
