import { type MigrateDownArgs, type MigrateUpArgs } from '@payloadcms/db-postgres'
import policies from '../seed/policies.json'
import { swapSections } from '../seed/sections'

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
  await payload.update({ collection: 'pages', id: page.id, data: { note: latest.note, body: swapSections(page.body, latest.body, changed), _status: 'published' } as never, req })
}

/** The words stay. They can be edited in the dashboard. */
export async function down(_: MigrateDownArgs): Promise<void> {}
