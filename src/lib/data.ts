import { draftMode } from 'next/headers'
import { getPayload, type DataFromGlobalSlug, type GlobalSlug, type Where } from 'payload'
import { cache } from 'react'
import config from '@payload-config'
import type { Category, Page, Post, Press, Project } from '@/payload-types'

export const payload = () => getPayload({ config })
/** True only after /next/preview has checked that the visitor is signed in. */
const drafting = async () => (await draftMode()).isEnabled

export const getGlobal = cache(async <S extends GlobalSlug>(slug: S): Promise<DataFromGlobalSlug<S>> => {
  const [p, draft] = [await payload(), await drafting()]
  return p.findGlobal({ slug, draft, depth: 2, overrideAccess: true }) as Promise<DataFromGlobalSlug<S>>
})

const live = (draft: boolean, dated = false): Where =>
  draft ? {} : { and: [{ _status: { equals: 'published' } }, ...(dated ? [{ publishedAt: { less_than_equal: new Date().toISOString() } }] : [])] }

type Docs = { posts: Post; press: Press; projects: Project; pages: Page }
const dated = { posts: true, press: true, projects: false, pages: false }

const list = async <C extends keyof Docs>(collection: C, draft: boolean): Promise<Docs[C][]> => {
  const { docs } = await (await payload()).find({
    collection, draft, depth: 1, limit: 0, pagination: false, where: live(draft, dated[collection]),
    sort: dated[collection] ? '-publishedAt' : collection === 'pages' ? 'title' : '_order',
  })
  return docs as unknown as Docs[C][]
}
export const getAll = cache(async <C extends keyof Docs>(collection: C) => list(collection, await drafting()))
/** For build time, when there is no visitor and so no draft mode to ask about. */
export const getPublished = <C extends keyof Docs>(collection: C) => list(collection, false)

export const getOne = cache(async <C extends keyof Docs>(collection: C, slug: string): Promise<Docs[C] | null> => {
  const draft = await drafting()
  const { docs } = await (await payload()).find({
    collection, draft, depth: 2, limit: 1, pagination: false, where: { and: [{ slug: { equals: slug } }, live(draft, dated[collection])] },
  })
  return (docs[0] as unknown as Docs[C]) ?? null
})

export const getCategories = cache(async (): Promise<Category[]> =>
  (await (await payload()).find({ collection: 'categories', depth: 1, limit: 0, pagination: false, sort: '_order' })).docs)
export const getWorkTypes = cache(async () =>
  (await (await payload()).find({ collection: 'work-types', depth: 0, limit: 0, pagination: false, sort: '_order' })).docs)

export const findForward = async (path: string) => {
  const { docs } = await (await payload()).find({ collection: 'redirects', where: { from: { equals: path } }, limit: 1, depth: 1 })
  const to = docs[0]?.to
  if (!to) return null
  const permanent = docs[0].type !== '307'
  if (to.type === 'custom') return to.url && to.url !== path ? { url: to.url, permanent } : null
  const base = { posts: '/blog', projects: '/work', press: '/media', pages: '' }
  const ref = to.reference
  return ref && typeof ref.value === 'object' ? { url: `${base[ref.relationTo]}/${ref.value.slug}/`, permanent } : null
}
/** Relationship fields can be a bare id; pages only ever want the document. */
export const doc = <T extends object>(v: T | number | null | undefined): T | null => (v && typeof v === 'object' ? v : null)
