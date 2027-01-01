import { type JSXConvertersFunction, RichText } from '@payloadcms/richtext-lexical/react'
import { youtubeId } from '@/lib/youtube'
import { headings, plain } from '@/lib/text'
import type { Media } from '@/payload-types'
import { Picture } from './bits'
import { YouTube } from './interactive'

const base: Record<string, string> = { posts: '/blog', projects: '/work', press: '/media', pages: '' }
type Cell = { headerState?: number; colSpan?: number; rowSpan?: number; children: never[] }

export function Rich({ data }: { data: unknown }) {
  if (!data) return null
  const found = headings(data)
  let n = 0
  const converters: JSXConvertersFunction = ({ defaultConverters }) => ({
    ...defaultConverters,
    heading: ({ node, nodesToJSX }) => {
      const Tag = node.tag
      const id = Tag === found[n]?.tag && found[n].text === plain(node as never) ? found[n++].id : undefined
      return <Tag id={id}>{nodesToJSX({ nodes: node.children })}</Tag>
    },
    list: ({ node, nodesToJSX }) => { const Tag = node.tag; return <Tag className="wp-block-list">{nodesToJSX({ nodes: node.children })}</Tag> },
    listitem: ({ node, nodesToJSX }) => <li>{nodesToJSX({ nodes: node.children })}</li>,
    link: ({ node, nodesToJSX }) => {
      const { linkType, doc, url, newTab } = node.fields
      const to = doc && typeof doc.value === 'object' ? `${base[doc.relationTo] ?? ''}/${(doc.value as { slug?: string }).slug}/` : '/'
      const href = linkType === 'internal' ? to : (url ?? '')
      return <a href={href} {...(newTab ? { target: '_blank' } : {})} rel={/^https?:/.test(href) ? 'noopener' : undefined}>{nodesToJSX({ nodes: node.children })}</a>
    },
    table: ({ node, nodesToJSX }) => {
      const rows = node.children as unknown as { children: Cell[] }[]
      const isHead = (r?: { children: Cell[] }) => Boolean(r?.children.length && r.children.every((c) => (c.headerState ?? 0) & 1))
      const row = (r: { children: Cell[] }, i: number) => (
        <tr key={i}>{r.children.map((c, j) => { const T = c.headerState ? 'th' : 'td'; return <T key={j} colSpan={c.colSpan && c.colSpan > 1 ? c.colSpan : undefined} rowSpan={c.rowSpan && c.rowSpan > 1 ? c.rowSpan : undefined} scope={c.headerState ? (c.headerState & 1 ? 'col' : 'row') : undefined}>{nodesToJSX({ nodes: c.children.length === 1 ? ((c.children[0] as { children?: never[] }).children ?? []) : c.children })}</T> })}</tr>
      )
      const head = isHead(rows[0])
      return <figure className="wp-block-table" role="region" aria-label="Table" tabIndex={0}><table>{head && <thead>{row(rows[0], 0)}</thead>}<tbody>{rows.slice(head ? 1 : 0).map(row)}</tbody></table></figure>
    },
    upload: ({ node }) => {
      const m = node.value as Media
      if (!m || typeof m !== 'object') return null
      if (!m.mimeType?.startsWith('image/')) return <p><a href={m.url ?? ''}>{m.alt || m.filename}</a></p>
      const caption = (node.fields as { caption?: string } | undefined)?.caption
      return <figure className="pic"><Picture pic={{ upload: m }} sizes="(max-width: 960px) 92vw, 760px" />{caption && <figcaption>{caption}</figcaption>}</figure>
    },
    blocks: {
      pullquote: ({ node }: { node: { fields: { text: string } } }) => <figure className="wp-block-pullquote"><blockquote><p>{node.fields.text}</p></blockquote></figure>,
      youtube: ({ node }: { node: { fields: { url: string; title: string } } }) => <YouTube id={youtubeId(node.fields.url)} title={node.fields.title} />,
    },
  })
  return <RichText data={data as never} converters={converters} disableContainer />
}
