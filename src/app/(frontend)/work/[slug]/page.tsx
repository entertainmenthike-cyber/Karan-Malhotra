import '@/styles/pages/story.css'
import '@/styles/prose.css'
import { notFound } from 'next/navigation'
import type { WorkType } from '@/payload-types'
import { Go, H2, JsonLd, Picture, Results } from '@/components/site/bits'
import { ContactBoard } from '@/components/site/ContactBoard'
import { BeforeAfter } from '@/components/site/interactive'
import { Rich } from '@/components/site/Rich'
import { doc, getGlobal, getOne, getPublished } from '@/lib/data'
import { forward } from '@/lib/forward'
import { describe, graph, ids, metadata, shareImage } from '@/lib/seo'
import { paragraphs } from '@/lib/text'
import { absolute } from '@/lib/url'

type Props = { params: Promise<{ slug: string }> }
export const generateStaticParams = async () => (await getPublished('projects')).filter((p) => p.hasStory).map(({ slug }) => ({ slug }))
const s = (v: string) => ({ '--s': v }) as React.CSSProperties

export async function generateMetadata({ params }: Props) {
  const p = await getOne('projects', (await params).slug)
  return p?.hasStory ? metadata({ path: `/work/${p.slug}/`, title: p.title, description: p.intro || p.summary, seo: p.meta, pic: p.cover }) : {}
}

export default async function Story({ params }: Props) {
  const { slug } = await params
  const [p, site] = await Promise.all([getOne('projects', slug), getGlobal('site')])
  if (!p?.hasStory) { await forward(`/work/${slug}/`); notFound() }
  const path = `/work/${p.slug}/`
  const text = describe({ title: p.title, description: p.intro || p.summary, seo: p.meta }, site)
  const work = { '@type': 'CreativeWork', '@id': `${absolute(path)}#work`, name: p.title, description: text.description, creator: { '@id': ids.karan }, dateModified: p.updatedAt, image: shareImage(site, p.meta, p.cover).url, locationCreated: p.place ?? undefined, about: p.client ?? undefined, genre: doc<WorkType>(p.type)?.title }
  const { problem, compare, did, changed, lesson, next } = p
  return (<>
    <JsonLd data={graph(site, { path, crumbs: [['Work', '/work/'], [p.title, path]], extra: [work], ...text })} />
    <section className="cs bb"><div className="ct2"><h1 className="h1" style={s('clamp(48px,6.6vw,98px)')} data-load="title" data-wait="180">{p.title}</h1>{p.intro && <p className="p lead" data-load="up" data-wait="420">{p.intro}</p>}
      {p.after && <div className="d mny">{p.before && <span className="as">{p.before}</span>} <span className="y" data-load="count" data-wait="700" data-from={p.from ?? undefined} suppressHydrationWarning>{p.after}</span></div>}</div>
      <div className="ci"><Picture pic={p.cover} className="tall" first par=".9" /></div></section>
    {Boolean(p.facts?.length) && <section className="nn fx0"><div className="wr"><dl className="fx">{p.facts!.map((f, i) => <div key={f.id} data-in="up" data-i={i}><dt>{f.term}</dt><dd>{f.value}</dd></div>)}</dl></div></section>}
    {problem?.title && <section className="gg sp"><div className="wr two ts"><H2>{problem.title}</H2><div className="col20">{paragraphs(problem.text).map((t) => <p key={t} className="p" data-in="up">{t}</p>)}</div></div></section>}
    {compare?.title && <section className="nn sp"><div className="wr"><H2>{compare.title}</H2><p className="p as mt14 mb36">{compare.text}</p><BeforeAfter before={compare.beforeImage} after={compare.afterImage} /><div className="bal"><span>Before</span><span className="y">After</span></div></div></section>}
    {Boolean(did?.steps?.length) && <section className="bb sp"><div className="wr"><H2 mb={52}>{did!.title}</H2><ol className="sts">
      {did!.steps!.map((x, i) => <li key={x.id} className={`stp${i % 2 ? ' fl2' : ''}`} data-in="up"><div className="bi" data-in="lights" data-i="3"><Picture pic={x.image} /></div><div className="col14"><h3 className="h3" style={s('clamp(30px,3.2vw,46px)')}>{x.title}</h3><p className="p s19">{x.text}</p></div></li>)}</ol></div></section>}
    {Boolean(changed?.results?.length) && <section className="rs r2"><img src="/a/art/dusk.svg" alt="" width="1440" height="360" className="dsk" loading="lazy" /><div className="wr rel"><H2 mb={28}>{changed!.title}</H2><Results items={changed!.results} /></div></section>}
    {p.body && <section className="bb sp"><div className="wr"><div className="prose story"><Rich data={p.body} /></div></div></section>}
    {(lesson?.title || next?.title) && <section className="nn sp"><div className="wr">
      {lesson?.title && <div className="two ts solo"><div className="col14"><h3 className="h3" style={s('clamp(30px,3vw,44px)')}>{lesson.title}</h3><p className="p">{lesson.text}</p></div></div>}
      {next?.title && <div className="nx on" data-in="up"><div className="col14"><h3 className="h3 n" style={s('clamp(32px,3.4vw,50px)')}>{next.title}</h3><p className="p n">{next.text}</p></div><Go link={next.button} className="b dark" /></div>}</div></section>}
    <ContactBoard page={path} title={p.boardTitle} />
  </>)
}
