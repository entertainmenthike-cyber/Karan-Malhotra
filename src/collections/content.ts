import type { CollectionConfig, Field } from 'payload'
import { isSignedIn } from '../access'
import { f } from '../fields'
import { forwardOldSlug, liveSlugField, rememberLiveSlug } from '../hooks/forwardOldSlug'
import { refreshAfterChange, refreshAfterDelete } from '../hooks/revalidate'
import { previewUrl } from '../lib/preview'

// The website reads content on the server, so the public API gives visitors nothing, drafts included.
const access = { read: isSignedIn, readVersions: isSignedIn, create: isSignedIn, update: isSignedIn, delete: isSignedIn }
const drafts = { drafts: { autosave: { interval: 1500 } }, maxPerDoc: 25 }

const documentHooks = (base: string): CollectionConfig['hooks'] => ({
  beforeChange: [rememberLiveSlug],
  afterChange: [forwardOldSlug(base), refreshAfterChange],
  afterDelete: [refreshAfterDelete],
})
const preview = (base: string) => ({
  preview: (doc: Record<string, unknown>) => previewUrl(`${base}/${doc.slug}/`),
  livePreview: { url: ({ data }: { data: Record<string, unknown> }) => previewUrl(`${base}/${data.slug}/`) },
})

const publishedAt: Field = {
  name: 'publishedAt', label: 'Date', type: 'date', index: true, defaultValue: () => new Date().toISOString(),
  admin: { position: 'sidebar', date: { pickerAppearance: 'dayAndTime', displayFormat: 'd MMM yyyy, HH:mm' }, description: 'Publish with a future date and it goes live by itself, within the hour.' },
}
const closing: Field = {
  type: 'collapsible', label: 'Yellow strip at the end', admin: { initCollapsed: true },
  fields: [f.text('closingTitle', 'Question'), f.link('closing', 'Button')],
}

export const Posts: CollectionConfig = {
  slug: 'posts',
  labels: { singular: 'Blog post', plural: 'Blog posts' },
  admin: { group: 'Content', useAsTitle: 'title', defaultColumns: ['title', 'category', '_status', 'publishedAt'], ...preview('/blog') },
  defaultSort: '-publishedAt',
  access,
  versions: drafts,
  hooks: documentHooks('/blog'),
  fields: [
    { type: 'tabs', tabs: [
      { label: 'Write', fields: [
        f.text('title', 'Title', { required: true }),
        f.text('dek', 'Line under the title', { admin: { description: 'Also shown on cards.' } }),
        f.picture('cover', 'Cover'),
        { name: 'body', label: 'Post', type: 'richText', required: true },
        closing,
      ] },
    ] },
    f.slug(), liveSlugField, publishedAt,
    { name: 'category', label: 'Topic', type: 'relationship', relationTo: 'categories', required: true, admin: { position: 'sidebar' } },
    { name: 'related', label: 'Keep looking', type: 'relationship', relationTo: 'posts', hasMany: true, maxRows: 3, admin: { position: 'sidebar', description: 'Up to three. Left empty, posts on the same topic come first, then the newest.' },
      filterOptions: ({ id }) => (id ? { id: { not_equals: id } } : true) },
  ],
}

export const Categories: CollectionConfig = {
  slug: 'categories',
  labels: { singular: 'Blog topic', plural: 'Blog topics' },
  admin: { group: 'Content', useAsTitle: 'title' },
  orderable: true,
  access,
  hooks: { afterChange: [refreshAfterChange], afterDelete: [refreshAfterDelete] },
  fields: [f.text('title', 'Name', { required: true }), f.area('description', 'Line under the name', undefined, 2), f.slug()],
}

export const Press: CollectionConfig = {
  slug: 'press',
  labels: { singular: 'Media article', plural: 'Media articles' },
  admin: { group: 'Content', useAsTitle: 'title', defaultColumns: ['title', 'kind', 'outlet', '_status', 'publishedAt'], ...preview('/media'),
    description: 'Articles, interviews, podcasts, videos and talks on the Media page.' },
  defaultSort: '-publishedAt',
  access,
  versions: drafts,
  hooks: documentHooks('/media'),
  fields: [
    { type: 'tabs', tabs: [
      { label: 'Write', fields: [
        f.text('title', 'Title', { required: true }),
        { type: 'row', fields: [
          { name: 'kind', label: 'Type', type: 'select', required: true, defaultValue: 'article', options: [
            { value: 'article', label: 'Article' }, { value: 'interview', label: 'Interview' }, { value: 'podcast', label: 'Podcast' },
            { value: 'video', label: 'Video' }, { value: 'talk', label: 'Talk' }, { value: 'social', label: 'Social channel' }] },
          f.text('outlet', 'Published by', { admin: { description: 'Shown under the title, such as YouTube, since November 2026.' } }),
        ] },
        { name: 'opens', label: 'When someone clicks', type: 'radio', required: true, defaultValue: 'link', options: [
          { value: 'link', label: 'Open the original on another site' }, { value: 'page', label: 'Read it here, on its own page' }] },
        { ...f.url('url', 'Link to the original'), admin: { description: 'Needed when it opens elsewhere. On its own page, it is credited as the source.' } } as Field,
        f.text('action', 'Words on the card link', { admin: { placeholder: 'Read the article' } }),
        f.picture('cover', 'Cover'),
        f.text('dek', 'Line under the title', { admin: { condition: (d) => d.opens === 'page' } }),
        { name: 'body', label: 'Article', type: 'richText', admin: { condition: (d) => d.opens === 'page' } },
      ] },
    ] },
    f.slug(), liveSlugField, publishedAt,
  ],
}

export const WorkTypes: CollectionConfig = {
  slug: 'work-types',
  labels: { singular: 'Type of work', plural: 'Types of work' },
  admin: { group: 'Content', useAsTitle: 'title', description: 'The filter buttons on the Work page.' },
  orderable: true,
  access,
  hooks: { afterChange: [refreshAfterChange], afterDelete: [refreshAfterDelete] },
  fields: [f.text('title', 'Name', { required: true }), f.slug()],
}

export const Projects: CollectionConfig = {
  slug: 'projects',
  labels: { singular: 'Work project', plural: 'Work projects' },
  admin: { group: 'Content', useAsTitle: 'title', defaultColumns: ['title', 'type', 'hasStory', '_status'], ...preview('/work'), description: 'Drag to change the order on the Work page.' },
  orderable: true,
  access,
  versions: drafts,
  hooks: documentHooks('/work'),
  fields: [
    { type: 'tabs', tabs: [
      { label: 'Card', description: 'How it looks in the list.', fields: [
        f.text('title', 'Title', { required: true }),
        f.area('summary', 'Summary'),
        f.text('role', 'Role and dates'),
        f.picture('cover', 'Picture'),
        { type: 'row', fields: [
          f.text('action', 'Button words', { defaultValue: 'See how it was done' }),
          f.text('soon', 'Shown when there is no story yet', { defaultValue: 'Full story coming soon' }),
        ] },
      ] },
      { label: 'Full story', description: 'Each part is left out of the page when it is empty.', fields: [
        f.area('intro', 'Opening line'),
        { type: 'row', fields: [f.text('before', 'Money line, before'), f.text('after', 'Money line, after'), { name: 'from', label: 'Count up from', type: 'number' }] },
        f.list('facts', 'Facts strip', 'Fact', [{ type: 'row', fields: [f.text('term', 'Label'), f.text('value', 'Value')] }], 'term'),
        { name: 'problem', label: 'The problem', type: 'group', fields: [f.text('title', 'Heading'), f.area('text', 'Text', 'Leave a blank line between paragraphs.', 5)] },
        { name: 'compare', label: 'Before and after slider', type: 'group', fields: [f.text('title', 'Heading'), f.text('text', 'Line under it'), f.picture('beforeImage', 'Before'), f.picture('afterImage', 'After')] },
        { name: 'did', label: 'What I did', type: 'group', fields: [f.text('title', 'Heading'), f.list('steps', 'Steps', 'Step', [f.text('title', 'Heading'), f.area('text', 'Text'), f.picture()], 'title')] },
        { name: 'changed', label: 'What changed', type: 'group', fields: [f.text('title', 'Heading'), f.results()] },
        { name: 'body', label: 'Anything else', type: 'richText' },
        { name: 'lesson', label: 'What it taught me', type: 'group', fields: [f.text('title', 'Heading'), f.area('text', 'Text')] },
        { name: 'next', label: 'Yellow box', type: 'group', fields: [f.text('title', 'Heading'), f.text('text', 'Text'), f.link('button', 'Button')] },
        { type: 'row', fields: [f.text('boardTitle', 'Heading above the contact form', { admin: { placeholder: 'Your turn.' } }), f.text('client', 'Client (for search engines)'), f.text('place', 'Place (for search engines)')] },
      ] },
    ] },
    f.slug(), liveSlugField,
    { name: 'type', label: 'Type of work', type: 'relationship', relationTo: 'work-types', admin: { position: 'sidebar' } },
    { name: 'hasStory', label: 'Has a full story page', type: 'checkbox', defaultValue: false, admin: { position: 'sidebar' } },
  ],
}

export const Pages: CollectionConfig = {
  slug: 'pages',
  labels: { singular: 'Plain page', plural: 'Plain pages' },
  admin: { group: 'Pages', useAsTitle: 'title', defaultColumns: ['title', 'slug', '_status'], ...preview(''), description: 'Simple text pages, such as Privacy or Terms.' },
  access,
  versions: drafts,
  hooks: documentHooks(''),
  fields: [
    { type: 'tabs', tabs: [{ label: 'Write', fields: [f.text('title', 'Title', { required: true }), f.text('note', 'Small line under the title'), { name: 'body', label: 'Text', type: 'richText', required: true }, { name: 'signed', label: 'Show my signature at the end', type: 'checkbox', defaultValue: false }] }] },
    { ...f.slug(), validate: (v: unknown) =>
      typeof v !== 'string' || !/^[a-z0-9]+(-[a-z0-9]+)*$/.test(v) ? 'Use small letters, numbers and dashes.'
        : ['about', 'admin', 'api', 'a', 'blog', 'books', 'capabilities', 'contact', 'lab', 'media', 'next', 'work'].includes(v) ? 'That address is already used by the site.' : true } as Field,
    liveSlugField,
  ],
}
