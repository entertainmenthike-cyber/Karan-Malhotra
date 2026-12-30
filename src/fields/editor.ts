import {
  BlocksFeature, BlockquoteFeature, BoldFeature, EXPERIMENTAL_TableFeature, FixedToolbarFeature, HeadingFeature, HorizontalRuleFeature,
  InlineToolbarFeature, ItalicFeature, LinkFeature, OrderedListFeature, ParagraphFeature, StrikethroughFeature, UnderlineFeature,
  UnorderedListFeature, UploadFeature, lexicalEditor,
} from '@payloadcms/richtext-lexical'
import { isSafeHref } from '../lib/url'
import { youtubeId } from '../lib/youtube'

export const editor = lexicalEditor({
  features: () => [
    ParagraphFeature(), HeadingFeature({ enabledHeadingSizes: ['h2', 'h3', 'h4'] }), BoldFeature(), ItalicFeature(), UnderlineFeature(),
    StrikethroughFeature(), UnorderedListFeature(), OrderedListFeature(), BlockquoteFeature(), HorizontalRuleFeature(),
    LinkFeature({
      enabledCollections: ['posts', 'projects', 'press', 'pages'],
      fields: ({ defaultFields }) => defaultFields.map((field) =>
        'name' in field && field.name === 'url'
          ? { ...field, validate: (v: unknown, { siblingData }: { siblingData: { linkType?: string } }) =>
              siblingData?.linkType === 'internal' || (typeof v === 'string' && isSafeHref(v)) ? true : 'Start with /, #, https://, mailto: or tel:' } as typeof field
          : field),
    }),
    UploadFeature({ enabledCollections: ['media'], collections: { media: { fields: [{ name: 'caption', type: 'text' }] } } }),
    EXPERIMENTAL_TableFeature(),
    BlocksFeature({ blocks: [
      { slug: 'pullquote', labels: { singular: 'Big quote', plural: 'Big quotes' }, fields: [{ name: 'text', type: 'textarea', required: true }] },
      { slug: 'youtube', labels: { singular: 'YouTube video', plural: 'YouTube videos' }, fields: [
        { name: 'url', label: 'YouTube link', type: 'text', required: true, validate: (v: unknown) => (typeof v === 'string' && youtubeId(v) ? true : 'Paste a YouTube link.') },
        { name: 'title', label: 'What the video is', type: 'text', required: true },
      ] },
    ] }),
    FixedToolbarFeature(), InlineToolbarFeature(),
  ],
})
