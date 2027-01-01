import { type MigrateDownArgs, type MigrateUpArgs, sql } from '@payloadcms/db-postgres'
import policies from '../seed/policies.json'

/** Puts the three policies on a site that already has content. A new site gets them from the seed instead. */
export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  const { rows } = await db.execute(sql`SELECT 1 FROM "site" WHERE "name" IS NOT NULL LIMIT 1`)
  if (!rows.length) return
  req.context.seeding = true

  const find = async (slug: string) => (await payload.find({ collection: 'pages', where: { slug: { equals: slug } }, limit: 1, depth: 0, req })).docs[0]
  for (const page of policies) {
    if (await find(page.slug)) continue
    const data = { ...page, _status: 'published' as const } as never
    // The old privacy page moves to its new address, and the old address forwards to it.
    const old = page.slug === 'privacy-policy' ? await find('privacy') : undefined
    if (old) await payload.update({ collection: 'pages', id: old.id, data, req })
    else await payload.create({ collection: 'pages', data, req })
  }

  const nav = await payload.findGlobal({ slug: 'navigation', depth: 0, req })
  const ours = ['/privacy/', ...policies.map((p) => `/${p.slug}/`)]
  const kept = (nav.footerLast ?? []).filter((l) => !ours.includes(l.url))
  await payload.updateGlobal({ slug: 'navigation', data: { footerLast: [...kept, ...policies.map((p) => ({ label: p.title, url: `/${p.slug}/` }))] }, req })
  const form = await payload.findGlobal({ slug: 'form-settings', depth: 0, req })
  if (!form.privacy?.url || form.privacy.url === '/privacy/') await payload.updateGlobal({ slug: 'form-settings', data: { privacy: { label: 'Privacy Policy', url: '/privacy-policy/' } }, req })
}

/** The words stay. Pages can be removed in the dashboard. */
export async function down(_: MigrateDownArgs): Promise<void> {}
