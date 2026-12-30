import type { CollectionAfterReadHook, CollectionConfig, UploadConfig } from 'payload'
import { isSignedIn } from '../access'
import { refreshAfterChange, refreshAfterDelete } from '../hooks/revalidate'

type UploadHandler = NonNullable<UploadConfig['handlers']>[number]
const webp = { format: 'webp' as const, options: { quality: 80 } }

const showStoredThumbnail: CollectionAfterReadHook = ({ doc }) => {
  const small = doc.sizes?.small
  const url = small?.filename ? small.url : doc.mimeType?.startsWith('image/') ? doc.url : null
  return url ? { ...doc, thumbnailURL: url } : doc
}

const sizeNames = ['small', 'medium', 'large', 'share'] as const

/** Unknown pictures are "not found", not a server error. Pictures in cloud storage are sent on to their real address. */
const findStored = (async (req, { params: { filename } }) => {
  const { docs: [file] } = await req.payload.find({
    collection: 'media', depth: 0, limit: 1, pagination: false,
    where: { or: [{ filename: { equals: filename } }, ...sizeNames.map((n) => ({ [`sizes.${n}.filename`]: { equals: filename } }))] },
    select: { filename: true, url: true, sizes: true },
  })
  if (!file) return Response.json({ errors: [{ message: 'Not found.' }] }, { status: 404 })
  const url = file.filename === filename ? file.url : sizeNames.map((n) => file.sizes?.[n]).find((x) => x?.filename === filename)?.url
  if (url?.startsWith('https://') && !new URL(url).pathname.startsWith('/api/')) return Response.redirect(url, 302)
}) as UploadHandler

export const Media: CollectionConfig = {
  slug: 'media',
  labels: { singular: 'File', plural: 'Pictures and files' },
  admin: { group: 'Content', useAsTitle: 'filename', defaultColumns: ['filename', 'alt', 'updatedAt'] },
  // Visitors can open a picture they were given, but cannot list the library.
  access: { read: ({ req }) => Boolean(req.user) || Boolean(req.pathname?.includes('/media/file/')), create: isSignedIn, update: isSignedIn, delete: isSignedIn },
  // The admin's small preview needs the final address of the small size, wherever the files are stored.
  forceSelect: { _objectKey: true, url: true, filename: true, mimeType: true, sizes: { small: { url: true, filename: true } } },
  hooks: { afterRead: [showStoredThumbnail], afterChange: [refreshAfterChange], afterDelete: [refreshAfterDelete] },
  upload: {
    staticDir: 'media',
    // SVG is left out on purpose: an SVG can carry scripts.
    mimeTypes: ['image/jpeg', 'image/png', 'image/webp', 'image/avif', 'image/gif', 'application/pdf'],
    handlers: [findStored],
    focalPoint: true,
    adminThumbnail: 'small',
    imageSizes: [
      { name: 'small', width: 640, withoutEnlargement: true, formatOptions: webp },
      { name: 'medium', width: 1200, withoutEnlargement: true, formatOptions: webp },
      { name: 'large', width: 1920, withoutEnlargement: true, formatOptions: webp },
      { name: 'share', width: 1200, height: 630, formatOptions: { format: 'jpeg', options: { quality: 82 } } },
    ],
  },
  fields: [{ name: 'alt', label: 'What it shows', type: 'text', required: true, admin: { description: 'One plain sentence. Read aloud by screen readers and used by image search.' } }],
}
