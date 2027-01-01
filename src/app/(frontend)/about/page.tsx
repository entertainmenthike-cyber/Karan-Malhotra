import '@/styles/pages/about.css'
import { Go, H2, JsonLd, Top } from '@/components/site/bits'
import { ContactBoard } from '@/components/site/ContactBoard'
import { getGlobal } from '@/lib/data'
import { describe, graph, ids, metadata } from '@/lib/seo'
import { paragraphs } from '@/lib/text'

export async function generateMetadata() {
  const page = await getGlobal('about')
  return metadata({ path: '/about/', title: page.title, description: page.text, seo: page.meta, pic: page.image })
}

export default async function About() {
  const [page, site] = await Promise.all([getGlobal('about'), getGlobal('site')])
  return (<>
    <JsonLd data={graph(site, { path: '/about/', type: 'ProfilePage', crumbs: [['About', '/about/']], about: { mainEntity: { '@id': ids.karan } }, ...describe({ title: page.title, description: page.text, seo: page.meta }, site) })} />
    <Top page={page} className="ab" />
    <section className="bb sp"><div className="wr two ts solo"><div className="col20"><H2>{page.storyTitle}</H2>
      {paragraphs(page.story).map((t) => <p key={t} className="p" data-in="up">{t}</p>)}{page.languages && <p className="p as s18">{page.languages}</p>}</div></div></section>
    {Boolean(page.beliefs?.length) && <section className="gg sp"><div className="wr"><H2 mb={48}>{page.beliefsTitle}</H2><ul className="blf">
      {page.beliefs!.map((b, i) => <li key={b.id} className="bel" data-in="up" data-i={i}><h3 className="h3">{b.title}</h3><p className="p s18 mt10">{b.text}</p></li>)}</ul></div></section>}
    <section className="nn sp" id="road"><div className="wr"><H2 mb={56}>{page.roadTitle}</H2><ol className="rdl">
      {page.road?.map((r, i) => <li key={r.id} data-in="up" data-i={i % 2}><span className="stn d" aria-hidden="true">{r.year}</span><div className="rdt"><span className="vh">{r.year}: </span>
        <h3 className="h3" style={{ '--s': 'clamp(24px,2.1vw,31px)' } as React.CSSProperties}>{r.title}</h3><p className="p s18">{r.text}</p></div></li>)}</ol>
      {page.education && <p className="p as s18 edu">{page.education}</p>}<div className="ob mt32"><Go link={page.primary} /><Go link={page.secondary} className="lk h" /></div></div></section>
    <ContactBoard page="/about/" />
  </>)
}
