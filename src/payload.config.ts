import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { postgresAdapter } from '@payloadcms/db-postgres'
import { resendAdapter } from '@payloadcms/email-resend'
import { redirectsPlugin } from '@payloadcms/plugin-redirects'
import { seoPlugin } from '@payloadcms/plugin-seo'
import { vercelBlobStorage } from '@payloadcms/storage-vercel-blob'
import { buildConfig } from 'payload'
import sharp from 'sharp'
import { isSignedIn } from './access'
import { Categories, Pages, Posts, Press, Projects, WorkTypes } from './collections/content'
import { Enquiries } from './collections/Enquiries'
import { Media } from './collections/Media'
import { Users } from './collections/Users'
import { editor } from './fields/editor'
import { globals } from './globals'
import { refreshAfterChange, refreshAfterDelete } from './hooks/revalidate'
import { absolute, isSafeHref, runningUrl, siteUrl, vercelUrl } from './lib/url'

const dirname = path.dirname(fileURLToPath(import.meta.url))
const production = process.env.NODE_ENV === 'production'
const secret = process.env.PAYLOAD_SECRET || ''
if (production && secret.length < 32) throw new Error('PAYLOAD_SECRET is missing or shorter than 32 characters.')

const migrating = process.argv.some((a) => a.startsWith('migrate'))
const connectionString = (migrating && (process.env.DATABASE_URL_UNPOOLED || process.env.POSTGRES_URL_NON_POOLING)) || process.env.DATABASE_URL || process.env.POSTGRES_URL
const host = (name: string) => process.env[name] && `https://${process.env[name]}`
// Only these addresses may use a signed-in session.
const own = [siteUrl, vercelUrl, runningUrl(), host('VERCEL_URL'), host('VERCEL_BRANCH_URL'), host('VERCEL_PROJECT_PRODUCTION_URL')].filter((v): v is string => Boolean(v))

const base: Record<string, string> = { posts: '/blog', projects: '/work', press: '/media', pages: '' }
const place: Record<string, string> = { home: '/', about: '/about/', capabilities: '/capabilities/', 'work-page': '/work/', 'blog-page': '/blog/', 'media-page': '/media/', 'lab-page': '/lab/', 'books-page': '/books/', 'contact-page': '/contact/' }

export default buildConfig({
  secret,
  telemetry: false,
  // The website reads its content directly, so the extra public API stays off.
  graphQL: { disable: true, disablePlaygroundInProduction: true },
  cors: own,
  csrf: own,
  maxDepth: 4,
  editor,
  sharp,
  collections: [Posts, Press, Projects, Media, Categories, WorkTypes, Pages, Enquiries, Users],
  globals,
  admin: {
    user: Users.slug,
    avatar: 'default',
    meta: { titleSuffix: ' | Karan Malhotra', robots: 'noindex, nofollow', icons: [{ url: '/a/icons/favicon.svg', type: 'image/svg+xml' }] },
    importMap: { baseDir: path.resolve(dirname, '..') },
    components: {
      graphics: { Logo: '@/components/admin/Brand#Logo', Icon: '@/components/admin/Brand#Icon' },
      beforeDashboard: ['@/components/admin/Dashboard#Dashboard'],
    },
    livePreview: { breakpoints: [{ name: 'phone', label: 'Phone', width: 390, height: 844 }, { name: 'tablet', label: 'Tablet', width: 820, height: 1180 }, { name: 'desktop', label: 'Desktop', width: 1440, height: 900 }] },
  },
  upload: { limits: { fileSize: 20_000_000 } },
  db: postgresAdapter({
    pool: { connectionString, max: production ? 5 : 10 },
    push: false,
    migrationDir: path.resolve(dirname, 'migrations'),
  }),
  email: process.env.RESEND_API_KEY
    ? resendAdapter({ apiKey: process.env.RESEND_API_KEY, defaultFromName: 'Karan Malhotra website', defaultFromAddress: process.env.EMAIL_FROM || 'onboarding@resend.dev' })
    : undefined,
  plugins: [
    seoPlugin({
      collections: ['posts', 'projects', 'press', 'pages', 'categories'],
      globals: Object.keys(place),
      uploadsCollection: 'media',
      tabbedUI: true,
      interfaceName: 'Seo',
      generateTitle: ({ doc }) => [doc?.title ?? doc?.hero?.title, 'Karan Malhotra'].filter(Boolean).join(' | '),
      generateDescription: ({ doc }) => doc?.dek || doc?.intro || doc?.summary || doc?.description || doc?.text || doc?.hero?.text || '',
      generateURL: ({ doc, collectionSlug, globalSlug }) =>
        absolute(globalSlug ? place[globalSlug] ?? '/' : collectionSlug === 'categories' ? `/blog/category/${doc?.slug}/` : `${base[collectionSlug ?? ''] ?? ''}/${doc?.slug ?? ''}/`),
      fields: ({ defaultFields }) => [...defaultFields, { name: 'noindex', label: 'Keep this page out of search engines', type: 'checkbox', defaultValue: false }],
    }),
    redirectsPlugin({
      collections: ['posts', 'projects', 'press', 'pages'],
      redirectTypes: ['308', '307'],
      overrides: {
        labels: { singular: 'Forward', plural: 'Forwarded addresses' },
        admin: { group: 'Settings', description: 'Send old addresses to new ones, so links and rankings are kept.' },
        access: { read: isSignedIn, create: isSignedIn, update: isSignedIn, delete: isSignedIn },
        hooks: { afterChange: [refreshAfterChange], afterDelete: [refreshAfterDelete] },
        fields: ({ defaultFields }) => defaultFields.map((field) => 'name' in field && field.name === 'from'
          ? { ...field, admin: { description: 'The old address, such as /old-page/' }, validate: (v: unknown) => (typeof v === 'string' && /^\/(?!\/)/.test(v) && isSafeHref(v) ? true : 'Start with one /'),
              hooks: { beforeValidate: [({ value }: { value?: unknown }) => (typeof value === 'string' ? value.trim().replace(/^https?:\/\/[^/]+/, '').split(/[?#]/)[0].replace(/\/*$/, '/') : value)] } } as typeof field
          : field),
      },
    }),
    vercelBlobStorage({
      enabled: Boolean(process.env.BLOB_READ_WRITE_TOKEN),
      token: process.env.BLOB_READ_WRITE_TOKEN || '',
      collections: { media: { disablePayloadAccessControl: true } },
      addRandomSuffix: true,
      // Lets phone photos larger than Vercel's 4.5 MB request limit go straight to storage.
      clientUploads: true,
    }),
  ],
  typescript: { outputFile: path.resolve(dirname, 'payload-types.ts') },
})
