import type { CollectionAfterChangeHook, CollectionAfterDeleteHook, GlobalAfterChangeHook, PayloadRequest } from 'payload'
import { revalidatePath } from 'next/cache'

/** Pages are served as ready-made files. This rebuilds them as soon as something is published. */
const refresh = (req: PayloadRequest) => {
  if (req.context.seeding) return
  try {
    revalidatePath('/', 'layout')
    for (const file of ['/sitemap.xml', '/robots.txt', '/llms.txt', '/feed.xml']) revalidatePath(file)
  } catch (err) {
    req.payload.logger.warn({ err }, 'Could not refresh the website pages')
  }
}

export const refreshAfterChange: CollectionAfterChangeHook = ({ doc, previousDoc, req }) => {
  // Saving a draft of something never published changes nothing for visitors.
  if (!('_status' in doc) || doc._status === 'published' || previousDoc?._status === 'published') refresh(req)
  return doc
}
export const refreshAfterDelete: CollectionAfterDeleteHook = ({ doc, req }) => { refresh(req); return doc }
export const refreshAfterGlobal: GlobalAfterChangeHook = ({ doc, req }) => { refresh(req); return doc }
