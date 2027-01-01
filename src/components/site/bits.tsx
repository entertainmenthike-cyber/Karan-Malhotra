import type { Media, Site } from '@/payload-types'

type Pic = { art?: string | null; upload?: number | Media | null; alt?: string | null } | null | undefined
type PicProps = { pic: Pic; className?: string; par?: string; first?: boolean; wipe?: boolean; plain?: boolean; style?: React.CSSProperties; sizes?: string }

const upload = (pic: Pic) => (pic?.upload && typeof pic.upload === 'object' ? pic.upload : null)
export const src = (pic: Pic) => upload(pic)?.url ?? (pic?.art ? `/a/art/${pic.art}.svg` : null)

/** An illustration or an uploaded picture. Uploads come with smaller versions for phones. */
export function Picture({ pic, className, par, first, wipe, plain, style, sizes = '(max-width: 760px) 92vw, 620px' }: PicProps) {
  const up = upload(pic)
  const url = src(pic)
  if (!url) return null
  const set = up ? [up.sizes?.small, up.sizes?.medium, up.sizes?.large].filter((s) => s?.url && s.width).map((s) => `${s!.url} ${s!.width}w`).join(', ') : ''
  const motion = { ...(par ? { 'data-par': par } : {}), ...(wipe ? { 'data-load': 'wipe', 'data-wait': '300', 'data-cover': '' } : {}) }
  return (
    <img src={url} srcSet={set || undefined} sizes={set ? sizes : undefined} alt={pic?.alt || up?.alt || ''} className={className} style={style} {...motion}
      {...(plain ? {} : { width: up?.width ?? 960, height: up?.height ?? 600 })}
      {...(first ? { fetchPriority: 'high' as const } : plain ? {} : { loading: 'lazy' as const, decoding: 'async' as const })} />
  )
}

export const Lamps = ({ at = [18, 82] }: { at?: number[] }) => at.map((l) => <span key={l} className="lamp" style={{ left: `${l}%` }} aria-hidden="true" />)

export const Mark = ({ size, dark }: { size: number; dark?: boolean }) => (
  <svg viewBox="0 0 100 100" width={size} height={size} aria-hidden="true" className="kk">
    <path d="M10 6L32 6L32 94L10 94ZM38 50L66 6L94 6Z" fill={dark ? '#0E2A21' : '#F3F0DC'} /><path d="M38 50L94 94L66 94Z" fill="#F2B632" />
  </svg>
)

type Link = { label?: string | null; url?: string | null } | null | undefined
const away = (u: string) => /^https?:/.test(u)
export function Go({ link, className = 'b', ev = 'cta' }: { link: Link; className?: string; ev?: string }) {
  if (!link?.label || !link.url) return null
  return <a className={className} href={link.url} rel={away(link.url) ? 'noopener' : undefined} data-ev={away(link.url) ? 'outbound' : ev}>{link.label}</a>
}

const S = (s: string) => ({ '--s': s }) as React.CSSProperties
type Pageish = { title?: string | null; text?: string | null; image?: Pic }

export function Top({ page, className = '', pos, narrow, w18, children }: { page: Pageish; className?: string; pos?: string; narrow?: boolean; w18?: boolean; children?: React.ReactNode }) {
  return (
    <section className={`tp ${className}`}>
      <Picture pic={page.image} className="im" first plain sizes="100vw" style={pos ? { objectPosition: pos } : undefined} />
      <span className="bm" data-beam="" aria-hidden="true" />
      <div className="wr rel">
        <h1 className="h1" style={narrow ? { maxWidth: '5em' } : undefined} data-load="title" data-wait="180">{page.title}</h1>
        {page.text && <p className={`p lead${w18 ? ' w18' : ''}`} data-load="up" data-wait="420">{page.text}</p>}
        {children}
      </div>
    </section>
  )
}

export const H2 = ({ children, mb, s, className = '' }: { children: React.ReactNode; mb?: number; s?: string; className?: string }) =>
  children ? <h2 className={`h2 ${className}`} style={{ ...(s ? S(s) : {}), ...(mb ? { marginBottom: mb } : {}) }} data-in="title">{children}</h2> : null

export function Strip({ title, link }: { title?: string | null; link: Link }) {
  if (!title) return null
  return <section className="on ystrip"><div className="wr nxt"><H2 className="n s2">{title}</H2><Go link={link} className="b dark" /></div></section>
}

type Result = { id?: string | null; value: string; from?: number | null; label?: string | null; image?: Pic }
export function Results({ items }: { items?: Result[] | null }) {
  if (!items?.length) return null
  const up = [0, 56, 20]
  return (
    <ul className="dbs" tabIndex={0} aria-label="Results">
      {items.map((r, i) => (
        <li key={r.id ?? i} className="db" style={{ '--up': `${up[i % 3]}px` } as React.CSSProperties} data-in="board" data-i={i}>
          <div className="on lit bdr"><Lamps /><Picture pic={r.image} className="dpic" />
            <div className="dt"><p className="d dnum" data-in="count" data-i={i} data-from={r.from ?? undefined} suppressHydrationWarning>{r.value}</p><p className="dlab">{r.label}</p></div></div>
          <div aria-hidden="true" className="lg"><span /><span /></div>
        </li>
      ))}
    </ul>
  )
}

type Dated = { date?: string | null; day?: string; read?: number }
const icon = { viewBox: '0 0 24 24', width: 18, height: 18, fill: 'none', stroke: 'currentColor', strokeWidth: 2, strokeLinecap: 'round', 'aria-hidden': true } as const
/** When it was posted and how long it takes to read. */
export function Stamp({ date, day, read, className = '' }: Dated & { className?: string }) {
  if (!day && !read) return null
  return (
    <span className={`stp ${className}`}>
      {date && day && <span><svg {...icon}><path d="M4 6h16v14H4zM4 10.5h16M8 3.5v4M16 3.5v4" /></svg><time dateTime={date}>{day}</time></span>}
      {Boolean(read) && <span><svg {...icon}><circle cx="12" cy="12" r="9" /><path d="M12 7v5.3l3.4 2" /></svg>{read} min read</span>}
    </span>
  )
}

export type Card = Dated & { href: string; title: string; dek?: string | null; tag?: string | null; pic: Pic }
export function BlogCard({ card, className = '', motion }: { card: Card; className?: string; motion?: number }) {
  return (
    <a href={card.href} className={`bc h ${className}`} {...(motion === undefined ? {} : { 'data-in': 'up', 'data-i': motion })}>
      <span className="bi"><Picture pic={card.pic} /></span>
      <span className="bt">{card.tag && <span className="cat">{card.tag}</span>}<span className="bh d">{card.title}</span>{card.dek && <span className="bd2">{card.dek}</span>}<Stamp date={card.date} day={card.day} read={card.read} /></span>
    </a>
  )
}

/** "<" is escaped so nothing typed in the dashboard can close the script tag. */
export const JsonLd = ({ data }: { data: object }) => (
  <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, '\\u003c') }} />
)

export const Mail = ({ site }: { site: Site }) => <a className="ml" href={`mailto:${site.email}`} data-ev="email">{site.email}</a>
