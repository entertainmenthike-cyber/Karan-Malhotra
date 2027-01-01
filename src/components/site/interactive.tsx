'use client'
import { useEffect, useRef, useState, useSyncExternalStore } from 'react'
import type { Home, Media } from '@/payload-types'
import { BlogCard, Picture, type Card } from './bits'

type Pic = { art?: string | null; upload?: number | Media | null; alt?: string | null } | null | undefined
const never = () => () => {}
/** False on the server and the first paint, so controls that need scripts only appear once they work. */
const useReady = () => useSyncExternalStore(never, () => true, () => false)

export function GazeSwitch({ labels }: { labels: [string, string] }) {
  const [look, setLook] = useState(false)
  const box = useRef<HTMLDivElement>(null)
  const ready = useReady()
  const pick = (on: boolean) => { setLook(on); box.current?.closest('.hero')?.classList.toggle('gaze', on) }
  return (
    <div ref={box} role="group" aria-label="What to show" className="tg wd" data-gaze="" hidden={!ready}>
      {labels.map((l, i) => <button key={i} type="button" aria-pressed={look === Boolean(i)} onClick={() => pick(Boolean(i))}>{l}</button>)}
    </div>
  )
}

export function Signs({ signs, title, link }: { signs: NonNullable<Home['signs']>; title?: string | null; link?: Home['signsLink'] }) {
  const [at, setAt] = useState(0)
  const [moved, setMoved] = useState(false)
  const pick = (i: number) => { if (i !== at) { setAt(i); setMoved(true) } }
  const now = signs[at] ?? signs[0]
  if (!now) return null
  return (
    <section className="nm" aria-label="Where I have worked">
      <div className="nw"><img src="/a/art/names.svg" alt="" width="900" height="860" className="nb" loading="lazy" />
        {signs.map((s, i) => (
          <button key={s.id} type="button" className={`sg g${i} s-${s.colour}`} aria-pressed={i === at} data-in="board" data-i={i}
            style={{ '--x': `${s.x}%`, '--y': `${s.y}%`, '--w': `${s.w}%`, '--h': `${s.h}%`, '--f': `${s.size}cqw` } as React.CSSProperties}
            onClick={() => pick(i)} onFocus={() => pick(i)} onPointerEnter={(e) => { if (e.pointerType === 'mouse') pick(i) }}>
            <span className="sn d">{s.big}</span>{s.small && <span className="s2">{s.small}</span>}
          </button>
        ))}
      </div>
      <div className="nt"><h2 className="h2" data-in="title">{title}</h2>
        <div className="np" aria-live="polite"><div key={at} className={moved ? 'swp' : undefined}><p className="d npn">{now.name}</p><p className="npr"><span>{now.role}</span><br /><span className="as w5">{now.when}</span></p><p className="npt">{now.what}</p></div></div>
        {link?.url && <a className="lk" href={link.url}>{link.label}</a>}
      </div>
      <noscript><ul className="wr nsl">{signs.map((s) => <li key={s.id}>{s.name}: {s.role}, {s.when}. {s.what}</li>)}</ul></noscript>
    </section>
  )
}

type Figure = { choose: (i: number) => void; destroy: () => void }
declare global { interface Window { KMBoards?: (el: HTMLElement, on: (i: number) => void) => Figure } }

export function Offers({ title, offers }: { title?: string | null; offers: { id?: string | null; title: string; short?: string | null }[] }) {
  const stage = useRef<HTMLDivElement>(null)
  const figure = useRef<Figure>(null)
  const [lit, setLit] = useState(-1)
  useEffect(() => {
    let gone = false
    import('@/vendor/boards').then(() => { if (!gone && stage.current && window.KMBoards) figure.current = window.KMBoards(stage.current, setLit) })
    return () => { gone = true; figure.current?.destroy(); figure.current = null }
  }, [])
  const on = (i: number) => () => figure.current?.choose(i < 4 ? i : -1)
  return (
    <section className="nn sp"><div className="wr"><div className="cap">
      <div className="hl"><div id="boards" ref={stage} aria-hidden="true" /></div>
      <div className="mw0"><h2 className="h2" style={{ marginBottom: 32 }} data-in="title">{title}</h2>
        {offers.map((o, i) => (
          <a key={o.id} className="sv" href={`/capabilities/#o${i}`} data-in="up" data-i={i} onPointerEnter={on(i)} onFocus={on(i)} onPointerLeave={on(-1)} onBlur={on(-1)}>
            <span className="d svt" style={{ color: lit === i ? '#F2B632' : undefined }}>{o.title}</span><span className="svd">{o.short}</span>
          </a>
        ))}
      </div>
    </div></div></section>
  )
}

export function BeforeAfter({ before, after }: { before: Pic; after: Pic }) {
  const [v, setV] = useState(50)
  return (
    <div className="ba" style={{ '--v': `${v}%` } as React.CSSProperties}>
      <Picture pic={before} /><Picture pic={after} className="aft" />
      <span className="bar" aria-hidden="true"><span /></span>
      <input type="range" min="0" max="100" value={v} onChange={(e) => setV(Number(e.target.value))} aria-label="Compare before and after" />
    </div>
  )
}

const found = (n: number) => `${n}${n === 1 ? ' result' : ' results'}`

type Work = { key: string; type?: string; view: React.ReactNode }
export function WorkList({ types, items, all }: { types: { slug: string; title: string }[]; items: Work[]; all: string }) {
  const [pick, setPick] = useState('')
  const [used, setUsed] = useState(false)
  const ready = useReady()
  const count = items.filter((w) => !pick || w.type === pick).length
  return (<>
    <div role="group" aria-label="Filter the work" className="ch1" data-filter="" hidden={!ready}>
      {[{ slug: '', title: all }, ...types].map((t) => <button key={t.slug} type="button" className="cp" aria-pressed={pick === t.slug} onClick={() => { setPick(t.slug); setUsed(true) }}>{t.title}</button>)}
    </div>
    <p className="vh" aria-live="polite">{pick ? found(count) : ''}</p>
    <ul className={`wl${used ? ' sw' : ''}`}>{items.map((w) => <li key={w.key} data-in="up" hidden={Boolean(pick && w.type !== pick)}>{w.view}</li>)}</ul>
  </>)
}

export type PostCard = Card & { topic?: string }
type PostListProps = { posts: PostCard[]; topics: { slug: string; title: string }[]; current?: string; labels: { all: string; search: string; emptyTitle: string; emptyText: string; emptyButton: string } }
export function PostList({ posts, topics, current = '', labels }: PostListProps) {
  const [topic, setTopic] = useState(current)
  const [q, setQ] = useState('')
  const input = useRef<HTMLInputElement>(null)
  useEffect(() => { const asked = new URLSearchParams(location.search).get('q'); if (asked) setQ(asked) }, [])
  // On a topic page the other topics are not loaded, so its links simply go to their own pages.
  const inPlace = !current
  const word = q.trim().toLowerCase()
  const resting = topic === current && !word
  const show = (p: PostCard, i: number) =>
    !(topic && p.topic !== topic) && !(word && !`${p.title} ${p.dek ?? ''} ${p.tag ?? ''}`.toLowerCase().includes(word)) && !(resting && inPlace && i === 0)
  const count = posts.filter(show).length
  return (<>
    <div className="tools">
      <nav className="ch1" aria-label="Topics">
        {[{ slug: '', title: labels.all }, ...topics].map((t) => (
          <a key={t.slug} className="cp" href={t.slug ? `/blog/category/${t.slug}/` : '/blog/'} aria-current={topic === t.slug ? 'true' : undefined}
            onClick={(e) => { if (inPlace && !e.metaKey && !e.ctrlKey) { e.preventDefault(); setTopic(t.slug) } }}>{t.title}</a>
        ))}
      </nav>
      <form className="sr" role="search" action="/blog/" onSubmit={(e) => e.preventDefault()}><label htmlFor="q">{labels.search}</label><input ref={input} id="q" name="q" type="search" value={q} onChange={(e) => setQ(e.target.value)} /></form>
    </div>
    <p aria-live="polite" className="vh">{resting ? '' : found(count)}</p>
    <div className={`gr cr${resting ? '' : ' sw'}`}>{posts.map((p, i) => <div key={p.href} data-in="up" data-i={i % 3} hidden={!show(p, i)}><BlogCard card={p} /></div>)}</div>
    <div className="nof" hidden={count > 0 || (resting && posts.length > 0)}>
      <p className="d h3">{labels.emptyTitle}</p><p className="p">{labels.emptyText}</p>
      <a className="b" href="/blog/" onClick={(e) => { if (inPlace) { e.preventDefault(); setQ(''); setTopic(''); input.current?.focus() } }}>{labels.emptyButton}</a>
    </div>
  </>)
}

export function CopyLink() {
  const [done, setDone] = useState(false)
  const ready = useReady()
  return <button type="button" className="b" hidden={!ready} onClick={() => navigator.clipboard?.writeText(location.href.split('#')[0]).then(() => setDone(true))}>{done ? 'Link copied' : 'Copy link'}</button>
}

/** YouTube is only contacted after someone presses play. */
export function YouTube({ id, title }: { id: string; title: string }) {
  const [on, setOn] = useState(false)
  return (
    <figure className="yt">
      {on ? <iframe src={`https://www.youtube-nocookie.com/embed/${id}?autoplay=1`} title={title} allow="autoplay; encrypted-media; picture-in-picture" allowFullScreen />
        : <button type="button" onClick={() => setOn(true)} aria-label={`Play video: ${title}`}><img src={`https://i.ytimg.com/vi/${id}/hqdefault.jpg`} alt="" width="480" height="360" loading="lazy" /><span className="b">Play video</span></button>}
      <figcaption>{title}</figcaption>
    </figure>
  )
}
