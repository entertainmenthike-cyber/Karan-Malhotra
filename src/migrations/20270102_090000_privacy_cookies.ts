import { type MigrateDownArgs, type MigrateUpArgs } from '@payloadcms/db-postgres'
import policies from '../seed/policies.json'

type Node = { type?: string; children?: Node[]; text?: string }
const words = (n: Node): string => n.text ?? (n.children ?? []).map(words).join('')
/** Splits a page at its headings. The words before the first heading have an empty name. */
const split = (nodes: Node[]) => nodes.reduce<[string, Node[]][]>((all, n) => {
  if (n.type === 'heading') all.push([words(n), [n]])
  else all[all.length - 1][1].push(n)
  return all
}, [['', []]])

/** The parts of the privacy policy about cookies, analytics and keeping enquiries. Other parts stay as they are in the dashboard. */
const changed: Record<string, string> = {
  '': '', 'What I collect and why': 'What I collect and why', 'Cookies and what your browser remembers': 'Cookies', 'Counting visits': 'Analytics',
  'Who handles it for me': 'Who handles it for me', 'Information that leaves India': 'Information that leaves India', 'How long I keep it': 'How long I keep it',
}

export async function up({ payload, req }: MigrateUpArgs): Promise<void> {
  const page = (await payload.find({ collection: 'pages', where: { slug: { equals: 'privacy-policy' } }, limit: 1, depth: 0, req })).docs[0]
  if (!page?.body) return
  req.context.seeding = true
  const latest = policies.find((p) => p.slug === 'privacy-policy')!
  const fresh = new Map(split(latest.body.root.children as Node[]))
  const children = split(page.body.root.children as Node[]).flatMap(([name, nodes]) => (name in changed && fresh.get(changed[name])) || nodes)
  await payload.update({ collection: 'pages', id: page.id, data: { note: latest.note, body: { root: { ...page.body.root, children } }, _status: 'published' } as never, req })
}

/** The words stay. They can be edited in the dashboard. */
export async function down(_: MigrateDownArgs): Promise<void> {}
