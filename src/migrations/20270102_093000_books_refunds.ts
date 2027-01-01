import { type MigrateDownArgs, type MigrateUpArgs, sql } from '@payloadcms/db-postgres'
import content from '../seed/content.json'
import policies from '../seed/policies.json'
import { swapSections } from '../seed/sections'

/** The parts of the terms and the refund policy about cancelling. */
const changed: Record<string, Record<string, string>> = {
  'privacy-policy': {},
  'terms-of-service': { 'Cancelling and refunds': 'Cancelling and refunds' },
  'refund-policy': { 'The short version': 'The short version', 'Before work starts': 'Before you pay', 'After work starts': 'After you pay', 'Monthly work': 'Monthly work', 'What is not refunded': 'What is not refunded' },
}

/** The books page, the place in the footer, signed policies and the new refund rules, for a site that already has content. */
export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  const { rows } = await db.execute(sql`SELECT 1 FROM "site" WHERE "name" IS NOT NULL LIMIT 1`)
  if (!rows.length) return
  req.context.seeding = true

  for (const next of policies) {
    const page = (await payload.find({ collection: 'pages', where: { slug: { equals: next.slug } }, limit: 1, depth: 0, req })).docs[0]
    if (!page?.body) continue
    await payload.update({ collection: 'pages', id: page.id, data: { signed: true, note: next.note, body: swapSections(page.body, next.body, changed[next.slug]), _status: 'published' } as never, req })
  }

  await payload.updateGlobal({ slug: 'books-page', data: { ...content['books-page'], _status: 'published' } as never, req })
  await payload.updateGlobal({ slug: 'site', data: { place: content.site.place }, req })
  const nav = await payload.findGlobal({ slug: 'navigation', depth: 0, req })
  const books = { label: 'Books', url: '/books/' }
  const plus = (list: typeof nav.extra) => (list?.some((l) => l.url === books.url) ? list : [...(list ?? []), books])
  await payload.updateGlobal({ slug: 'navigation', data: { footerFirst: plus(nav.footerFirst), extra: plus(nav.extra) }, req })
}

/** The words stay. They can be edited in the dashboard. */
export async function down(_: MigrateDownArgs): Promise<void> {}
