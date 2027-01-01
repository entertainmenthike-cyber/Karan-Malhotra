import type { MigrateDownArgs, MigrateUpArgs } from '@payloadcms/db-postgres'
import policies from '../seed/policies.json'
import { swapSections } from '../seed/sections'

/** Monthly work now ends with one month's notice. Only that part of the refund policy changes. */
export async function up({ payload, req }: MigrateUpArgs): Promise<void> {
  const next = policies.find((p) => p.slug === 'refund-policy')
  const page = (await payload.find({ collection: 'pages', where: { slug: { equals: 'refund-policy' } }, limit: 1, depth: 0, req })).docs[0]
  if (!next || !page?.body) return
  req.context.seeding = true
  await payload.update({ collection: 'pages', id: page.id, data: { note: next.note, body: swapSections(page.body, next.body, { 'Monthly work': 'Monthly work' }), _status: 'published' } as never, req })
}

/** The words stay. They can be edited in the dashboard. */
export async function down(_: MigrateDownArgs): Promise<void> {}
