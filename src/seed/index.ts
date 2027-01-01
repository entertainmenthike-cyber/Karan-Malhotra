import { commitTransaction, createLocalReq, getPayload, initTransaction, killTransaction, type GlobalSlug } from 'payload'
import config from '@payload-config'
import content from './content.json'
import pages from './policies.json'

/** Fills an empty site once: the first admin and the original pages. Never touches a site that already has content. */
const payload = await getPayload({ config })
const req = await createLocalReq({ context: { seeding: true } }, payload)
const { site, cats, workTypes, posts, projects, press, ...globals } = content
const published = { _status: 'published' as const }

const { totalDocs: people } = await payload.count({ collection: 'users' })
const { ADMIN_EMAIL: email, ADMIN_INITIAL_PASSWORD: password } = process.env
const existing = await payload.findGlobal({ slug: 'site', depth: 0 })

await initTransaction(req)
try {
  if (people > 0) payload.logger.info('Seed: an account already exists')
  else if (email && password) {
    await payload.create({ collection: 'users', req, data: { name: content.site.name, email, password, role: 'admin' } })
    payload.logger.info('Seed: first admin created')
  } else payload.logger.warn('Seed: no admin yet. Set ADMIN_EMAIL and ADMIN_INITIAL_PASSWORD, then deploy again.')

  if (existing.name) payload.logger.info('Seed: content already there, nothing changed')
  else {
    const add = async (collection: string, docs: { slug: string }[]) => {
      const ids: Record<string, number> = {}
      for (const data of docs) ids[data.slug] = (await payload.create({ collection, data, req } as never) as { id: number }).id
      return ids
    }
    const topic = await add('categories', cats)
    const type = await add('work-types', workTypes)
    await add('posts', posts.map((p) => ({ ...p, ...published, category: topic[p.category] })))
    await add('projects', projects.map((p) => ({ ...p, ...published, type: type[p.type] })))
    // One minute apart, so they keep their order.
    await add('press', press.map((p, i) => ({ ...p, ...published, publishedAt: new Date(Date.now() - i * 60_000).toISOString() })))
    await add('pages', pages.map((p) => ({ ...p, ...published })))
    for (const [slug, data] of Object.entries(globals))
      await payload.updateGlobal({ slug: slug as GlobalSlug, data: { ...data, ...(['navigation', 'form-settings'].includes(slug) ? {} : published) }, req } as never)
    await payload.updateGlobal({ slug: 'site', data: site, req })
    payload.logger.info('Seed: original content added')
  }
  await commitTransaction(req)
} catch (err) {
  await killTransaction(req)
  payload.logger.error({ err }, 'Seed failed, nothing was saved')
  process.exit(1)
}
process.exit(0)
