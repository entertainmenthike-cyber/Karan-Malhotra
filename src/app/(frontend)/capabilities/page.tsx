import '@/styles/pages/capabilities.css'
import { Go, H2, JsonLd, Picture, Top } from '@/components/site/bits'
import { ContactBoard } from '@/components/site/ContactBoard'
import { getGlobal } from '@/lib/data'
import { describe, graph, ids, metadata } from '@/lib/seo'
import { absolute } from '@/lib/url'

export async function generateMetadata() {
  const page = await getGlobal('capabilities')
  return metadata({ path: '/capabilities/', title: page.title, description: page.text, seo: page.meta })
}

export default async function Capabilities() {
  const [page, site] = await Promise.all([getGlobal('capabilities'), getGlobal('site')])
  const offers = page.offers ?? []
  const services = offers.map((o, i) => ({ '@type': 'Service', '@id': absolute(`/capabilities/#o${i}`), name: o.title, description: [o.short && `${o.short}.`, o.text].filter(Boolean).join(' '), provider: { '@id': ids.karan }, areaServed: site.country }))
  return (<>
    <JsonLd data={graph(site, { path: '/capabilities/', crumbs: [['Capabilities', '/capabilities/']], extra: services, ...describe({ title: page.title, description: page.text, seo: page.meta }, site) })} />
    <Top page={page} pos="80% 100%"><nav aria-label="Offers" className="ixs">{offers.map((o, i) => <a key={o.id} href={`#o${i}`} className="ix"><span className="d">{o.title}</span><span className="s17">{o.quote}</span></a>)}</nav></Top>
    {offers.map((o, i) => (
      <section key={o.id} id={`o${i}`} className={`of ${['bb', 'gg', 'nn'][i % 3]}`}><div className="wr"><div className={`og${i % 2 ? ' fl2' : ''}`}>
        <div className="bi" data-in="wipe"><Picture pic={o.image} par=".12" /></div>
        <div className="ot"><H2 s="clamp(42px,5vw,74px)">{o.title}</H2>{o.quote && <p className="qt y" data-in="up" data-i="1">“{o.quote}”</p>}<p className="p" data-in="up" data-i="1">{o.text}</p>
          <ul className="gt">{o.items?.map((x, n) => <li key={x.id} data-in="up" data-i={n}>{x.text}</li>)}</ul>{o.expect && <p className="s18"><strong>What to expect:</strong> {o.expect}</p>}
          <div className="ob"><Go link={o.primary} /><Go link={o.secondary} className="lk h" /></div></div></div></div></section>
    ))}
    {Boolean(page.steps?.length) && <section className="nn sp"><div className="wr"><H2 mb={56}>{page.stepsTitle}</H2><ol className="hw">
      {page.steps!.map((s, i) => <li key={s.id} data-in="up" data-i={i}><span className="ms d" aria-hidden="true">{i + 1}</span><h3 className="h3">{s.title}</h3><p className="p s18 mt10">{s.text}</p></li>)}</ol></div></section>}
    {Boolean(page.no?.length) && <section className="on yy sp"><div className="wr two ts"><H2 className="n">{page.noTitle}</H2><ul className="nol">{page.no!.map((n, i) => <li key={n.id} data-in="up" data-i={i}>{n.text}</li>)}</ul></div></section>}
    <ContactBoard page="/capabilities/" />
  </>)
}
