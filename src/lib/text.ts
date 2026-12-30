type Node = { type?: string; tag?: string; text?: string; children?: Node[]; fields?: Record<string, unknown> }
type Rich = { root: Node } | null | undefined

export const plain = (n: Node | undefined): string =>
  !n ? '' : n.text ?? (typeof n.fields?.text === 'string' ? n.fields.text : (n.children ?? []).map(plain).join(n.type === 'root' || n.type === 'list' || n.type?.startsWith('table') ? ' ' : ''))
export const richText = (r: unknown) => plain((r as Rich)?.root).replace(/\s+/g, ' ').trim()
export const words = (r: unknown) => richText(r).split(' ').filter(Boolean).length
export const minutes = (r: unknown) => Math.max(1, Math.round(words(r) / 200))
export const clip = (s: string, n = 155) => (s.length <= n ? s : `${s.slice(0, s.lastIndexOf(' ', n)).replace(/[,.;:]$/, '')}…`)
export const paragraphs = (s?: string | null) => (s ?? '').split(/\n\s*\n/).map((x) => x.trim()).filter(Boolean)

const anchor = (s: string, i: number) =>
  `s-${i}-${s.toLowerCase().replace(/[^\p{L}\p{N}]+/gu, '-').replace(/^-+/, '').slice(0, 40).replace(/-+$/, '')}`
export const headings = (r: unknown) =>
  ((r as Rich)?.root.children ?? []).filter((n) => n.type === 'heading' && n.tag === 'h2').map((n, i) => ({ text: plain(n), id: anchor(plain(n), i + 1) }))
export const day = (iso?: string | null) =>
  iso ? new Intl.DateTimeFormat('en-GB', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'Asia/Kolkata' }).format(new Date(iso)) : ''
