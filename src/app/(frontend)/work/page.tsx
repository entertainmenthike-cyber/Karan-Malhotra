import '@/styles/pages/work.css'
import type { WorkType } from '@/payload-types'
import { JsonLd, Picture, Top } from '@/components/site/bits'
import { ContactBoard } from '@/components/site/ContactBoard'
import { WorkList } from '@/components/site/interactive'
import { doc, getAll, getGlobal, getWorkTypes } from '@/lib/data'
import { describe, graph, metadata } from '@/lib/seo'

export async function generateMetadata() {
  const page = await getGlobal('work-page')
  return metadata({ path: '/work/', title: page.title, description: page.text, seo: page.meta })
}

export default async function Work() {
  const [page, site, projects, types] = await Promise.all([getGlobal('work-page'), getGlobal('site'), getAll('projects'), getWorkTypes()])
  const items = projects.map((p, i) => {
    const type = doc<WorkType>(p.type)
    const flip = i % 2 ? ' fl2' : ''
    const inside = <><span className="bi" data-in="lights" data-i="3"><Picture pic={p.cover} first={i === 0} /></span><span className="wt">{type && <span className="cat y">{type.title}</span>}<span className="bh d wh">{p.title}</span>
      <span className="p s19">{p.summary}</span><span className="as s17">{p.role}</span>{p.hasStory ? <span className="b st">{p.action}</span> : p.soon && <span className="as s17">{p.soon}</span>}</span></>
    return { key: String(p.id), type: type?.slug, view: p.hasStory ? <a href={`/work/${p.slug}/`} className={`wk bc${flip}`} data-ev="project">{inside}</a> : <div className={`wk${flip}`}>{inside}</div> }
  })
  return (<>
    <JsonLd data={graph(site, { path: '/work/', type: 'CollectionPage', crumbs: [['Work', '/work/']], ...describe({ title: page.title, description: page.text, seo: page.meta }, site) })} />
    <Top page={page} pos="80% 100%" />
    <section className="bb wk0"><div className="wr"><WorkList all={page.allLabel || 'All'} items={items} types={types.filter((t) => projects.some((p) => doc<WorkType>(p.type)?.id === t.id)).map(({ slug, title }) => ({ slug, title }))} /></div></section>
    <ContactBoard page="/work/" />
  </>)
}
