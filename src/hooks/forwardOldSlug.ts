import type { CollectionAfterChangeHook, CollectionBeforeChangeHook, Field } from 'payload'

/** Remembers the address that is live, because a draft may already carry a new one. */
export const liveSlugField: Field = { name: 'liveSlug', type: 'text', admin: { hidden: true }, access: { create: () => false, update: () => false } }

export const rememberLiveSlug: CollectionBeforeChangeHook = ({ data, originalDoc, req }) => {
  delete req.context.oldSlug
  const slug = data.slug ?? originalDoc?.slug
  const live = originalDoc?.liveSlug
  if (data._status === 'published') {
    if (live && live !== slug) req.context.oldSlug = live
    data.liveSlug = slug
  }
  return data
}

/** When a published address changes, forward the old one so links and rankings survive. */
export const forwardOldSlug = (base: string): CollectionAfterChangeHook => async ({ doc, req }) => {
  const old = req.context.oldSlug
  if (typeof old !== 'string') return doc
  delete req.context.oldSlug
  const from = `${base}/${old}/`
  const to = `${base}/${doc.slug}/`
  // Clear any forward already leaving either address, so nothing loops or clashes.
  await req.payload.delete({ collection: 'redirects', where: { from: { in: [from, to] } }, req })
  await req.payload.update({ collection: 'redirects', where: { 'to.url': { equals: from } }, data: { to: { type: 'custom', url: to } }, req })
  await req.payload.create({ collection: 'redirects', data: { from, type: '308', to: { type: 'custom', url: to } }, req })
  return doc
}
