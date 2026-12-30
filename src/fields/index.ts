import type { Field, GroupField, TextField } from 'payload'
import { artOptions } from '../lib/art'
import { isSafeHref } from '../lib/url'

const text = (name: string, label: string, extra: Partial<TextField> = {}): Field =>
  ({ name, label, type: 'text', ...extra }) as Field
const area = (name: string, label: string, description?: string, rows = 3): Field =>
  ({ name, label, type: 'textarea', admin: { rows, description } })

const url = (name = 'url', label = 'Goes to', required = false): Field => ({
  name, label, type: 'text', required,
  admin: { description: 'A page on this site, like /contact/, or a full https:// address.' },
  validate: (v: unknown) => {
    if (!v) return required ? 'Add where this goes.' : true
    return typeof v === 'string' && isSafeHref(v) ? true : 'Start with /, #, https://, mailto: or tel:'
  },
})

const link = (name: string, label: string): GroupField => ({
  name, label, type: 'group',
  fields: [{ type: 'row', fields: [text('label', 'Words on it'), url()] }],
})

/** Pick one of the site's illustrations, or upload a picture. The upload wins. */
const picture = (name = 'image', label = 'Picture'): GroupField => ({
  name, label, type: 'group',
  fields: [
    { type: 'row', fields: [
      { name: 'art', label: 'Site illustration', type: 'select', enumName: 'art_choice', options: artOptions },
      text('alt', 'What it shows (for screen readers and search)'),
    ] },
    { name: 'upload', label: 'Or your own picture', type: 'upload', relationTo: 'media', admin: { description: 'Used instead of the illustration when set.' } },
  ],
})

const list = (name: string, label: string, singular: string, fields: Field[], rowField?: string): Field => ({
  name, label, type: 'array', labels: { singular, plural: label }, fields,
  admin: { initCollapsed: true, components: rowField ? { RowLabel: { path: '@/components/admin/RowLabel#RowLabel', clientProps: { field: rowField } } } : undefined },
})

const results = (name = 'results', label = 'Result boards'): Field =>
  list(name, label, 'Result', [
    { type: 'row', fields: [
      text('value', 'Big number', { required: true }),
      { name: 'from', label: 'Count up from', type: 'number', admin: { description: 'Leave empty to start at 0.' } },
    ] },
    text('label', 'What it means'),
    picture(),
  ], 'value')

const slug = (from = 'title'): Field => ({
  name: 'slug', label: 'Web address ending', type: 'text', required: true, unique: true, index: true,
  admin: { position: 'sidebar', description: 'Filled in for you. If you change it later, the old address forwards to the new one.' },
  hooks: { beforeValidate: [({ value, data }) => slugify(String(value || data?.[from] || ''))] },
  validate: (v: unknown) => (typeof v === 'string' && /^[a-z0-9]+(-[a-z0-9]+)*$/.test(v) ? true : 'Use small letters, numbers and dashes.'),
})

export const slugify = (s: string) =>
  s.normalize('NFKD').replace(/[\u0300-\u036f’'"“”]/g, '').toLowerCase().replace(/&/g, ' and ').replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '')

export const f = { text, area, url, link, picture, list, results, slug }
