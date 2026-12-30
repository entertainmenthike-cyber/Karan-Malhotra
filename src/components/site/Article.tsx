import '@/styles/pages/article.css'
import '@/styles/prose.css'
import type { Site } from '@/payload-types'
import { day, headings, minutes } from '@/lib/text'
import { absolute } from '@/lib/url'
import { BlogCard, H2, Mark, Picture, Strip, type Card } from './bits'
import { CopyLink } from './interactive'
import { Rich } from './Rich'

type Pic = React.ComponentProps<typeof Picture>['pic']
type Props = {
  site: Site; path: string; crumbs: [string, string][]; title: string; dek?: string | null; date?: string | null; cover: Pic; body: unknown
  source?: { label: string; url: string }; note?: string | null; related?: { title?: string | null; cards: Card[] }; closing?: { title?: string | null; link: React.ComponentProps<typeof Strip>['link'] }
}

export function Article({ site, path, crumbs, title, dek, date, cover, body, source, note, related, closing }: Props) {
  const toc = headings(body)
  const link = encodeURIComponent(absolute(path))
  return (<>
    <div className="pb" aria-hidden="true"><span data-bar="" /></div>
    <article>
      <header className="ahd"><div className="wr ah"><div className="col20">
        <nav aria-label="Breadcrumb" className="crb">{crumbs.map(([label, href], i) => <span key={href}>{i > 0 && <> <span aria-hidden="true">/</span> </>}<a href={href}>{label}</a></span>)}</nav>
        <h1 className="h1" style={{ '--s': 'clamp(46px,6.6vw,96px)' } as React.CSSProperties} data-load="title" data-wait="180">{title}</h1>
        {dek && <p className="p lead2" data-load="up" data-wait="420">{dek}</p>}
        <p className="s17 h">By <a href="/about/" rel="author">{site.name}</a>. {date && <>Published <time dateTime={date}>{day(date)}</time>. </>}{minutes(body)} minute read.{source && <> First published by <a href={source.url} rel="noopener">{source.label}</a>.</>}</p>
      </div></div><div className="wr av"><Picture pic={cover} first wipe sizes="(max-width: 1260px) 91vw, 1260px" /></div></header>
      <div className="bb abd"><div className="wr al">
        {toc.length > 1 ? <nav aria-label="On this page" className="toc"><p className="cat y">On this page</p><ol>{toc.map((h) => <li key={h.id}><a href={`#${h.id}`} className="tc">{h.text}</a></li>)}</ol></nav> : <span />}
        <div data-read="" className="rd prose"><Rich data={body} />
          <div className="shr"><CopyLink /><a className="lk h" href={`https://www.linkedin.com/sharing/share-offsite/?url=${link}`} rel="noopener" data-ev="share">Share on LinkedIn</a><a className="lk h" href={`https://wa.me/?text=${encodeURIComponent(title)}%20${link}`} rel="noopener" data-ev="share">WhatsApp</a></div>
          {note && <aside className="au" aria-label="About the writer"><div className="fx0n"><Mark size={64} /></div><p className="p s18">{note}</p></aside>}
        </div></div></div>
    </article>
    {Boolean(related?.cards.length) && <section className="nn sp"><div className="wr"><H2 mb={40}>{related!.title}</H2><div className="gr cr">{related!.cards.map((c, i) => <div key={c.href} data-in="up" data-i={i}><BlogCard card={c} /></div>)}</div></div></section>}
    <Strip title={closing?.title} link={closing?.link} />
  </>)
}
