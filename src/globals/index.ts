import type { Field, GlobalConfig } from 'payload'
import { isAdmin, isSignedIn } from '../access'
import { f } from '../fields'
import { refreshAfterGlobal } from '../hooks/revalidate'
import { previewUrl } from '../lib/preview'

type Tab = { label: string; description?: string; fields: Field[] }

const page = (slug: string, label: string, path: string, tabs: Tab[]): GlobalConfig => ({
  slug, label,
  admin: { group: 'Pages', preview: () => previewUrl(path), livePreview: { url: () => previewUrl(path) } },
  access: { read: isSignedIn, update: isSignedIn, readVersions: isSignedIn },
  versions: { drafts: { autosave: { interval: 1500 } }, max: 25 },
  hooks: { afterChange: [refreshAfterGlobal] },
  fields: [{ type: 'tabs', tabs }],
})
const settings = (slug: string, label: string, fields: Field[], group = 'Settings'): GlobalConfig => ({
  slug, label, admin: { group }, access: { read: isSignedIn, update: isAdmin, readVersions: isAdmin },
  versions: { max: 25 }, hooks: { afterChange: [refreshAfterGlobal] }, fields,
})

const top = (extra: Field[] = []): Tab => ({ label: 'Top', fields: [f.text('title', 'Heading', { required: true }), f.area('text', 'Text under it'), f.picture('image', 'Background picture'), ...extra] })
const strip: Field = { name: 'strip', label: 'Yellow strip at the end', type: 'group', fields: [f.text('title', 'Question'), f.link('button', 'Button')] }
const colour: Field = { name: 'colour', label: 'Colour', type: 'select', enumName: 'sign_colour', defaultValue: 'cream', options: ['cream', 'green', 'yellow', 'brick', 'night'].map((v) => ({ value: v, label: v[0].toUpperCase() + v.slice(1) })) }

export const Home = page('home', 'Home', '/', [
  { label: 'Hoarding', fields: [
    { name: 'hero', label: false, type: 'group', fields: [
      f.text('title', 'Big line', { required: true }), f.area('text', 'Text'), f.link('primary', 'Main button'), f.link('secondary', 'Second link'),
      f.text('pictureAlt', 'Scene, described for screen readers'),
      { type: 'collapsible', label: '“Where they look” switch', admin: { initCollapsed: true }, fields: [
        { name: 'showSwitch', label: 'Show the switch', type: 'checkbox', defaultValue: true },
        { type: 'row', fields: [f.text('sceneLabel', 'First button'), f.text('lookLabel', 'Second button')] },
        { type: 'row', fields: [f.text('lookOne', 'First sign'), f.text('lookTwo', 'Second sign')] },
      ] },
    ] },
  ] },
  { label: 'Results', fields: [f.area('claim', 'Statement'), f.area('claimText', 'Text'), f.results()] },
  { label: 'Signs', fields: [
    f.text('signsTitle', 'Heading'), f.link('signsLink', 'Link'),
    f.list('signs', 'Signs', 'Sign', [
      { type: 'row', fields: [f.text('big', 'Big word', { required: true }), f.text('small', 'Small words'), colour] },
      { type: 'row', fields: [f.text('name', 'Full name', { required: true }), f.text('role', 'Role'), f.text('when', 'When')] },
      f.area('what', 'What I did'),
      { type: 'collapsible', label: 'Place on the wall', admin: { initCollapsed: true, description: 'In percent of the wall.' }, fields: [
        { type: 'row', fields: [['x', 'From left'], ['y', 'From top'], ['w', 'Width'], ['h', 'Height'], ['size', 'Letter size']].map(([name, label]) => ({ name, label, type: 'number', required: true, min: 0, max: 100, defaultValue: { x: 0, y: 84, w: 30, h: 12, size: 5 }[name] }) as Field) },
      ] },
    ], 'name'),
  ] },
  { label: 'Featured work', fields: [{ name: 'feature', label: false, type: 'group', fields: [
    f.text('title', 'Heading'), f.area('text', 'Text'), { type: 'row', fields: [f.text('before', 'Money line, before'), f.text('after', 'Money line, after'), { name: 'from', label: 'Count up from', type: 'number' }] }, f.link('button', 'Button'), f.picture()] }] },
  { label: 'Offers', description: 'The four offers themselves are edited on the Capabilities page.', fields: [f.text('offersTitle', 'Heading')] },
  { label: 'Blog', fields: [f.text('blogTitle', 'Heading'), f.area('blogText', 'Text'), f.link('blogButton', 'Button'),
    { name: 'blogPosts', label: 'Posts to show', type: 'relationship', relationTo: 'posts', hasMany: true, maxRows: 3, admin: { description: 'Left empty, the three newest are used.' } }] },
  { label: 'Lab', fields: [f.text('labTitle', 'Heading'), f.area('labText', 'Text'), f.link('labLink', 'Link')] },
])

export const About = page('about', 'About', '/about/', [
  top(),
  { label: 'Story', fields: [f.text('storyTitle', 'Heading'), f.area('story', 'Story', 'Leave a blank line between paragraphs.', 10), f.text('languages', 'Small line after it')] },
  { label: 'Beliefs', fields: [f.text('beliefsTitle', 'Heading'), f.list('beliefs', 'Beliefs', 'Belief', [f.text('title', 'Belief'), f.area('text', 'Text')], 'title')] },
  { label: 'Road', fields: [f.text('roadTitle', 'Heading'), f.list('road', 'Stops', 'Stop', [{ type: 'row', fields: [f.text('year', 'Year'), f.text('title', 'What')] }, f.area('text', 'Text')], 'title'),
    f.area('education', 'Education line'), f.link('primary', 'Button'), f.link('secondary', 'Link')] },
])

export const Capabilities = page('capabilities', 'Capabilities', '/capabilities/', [
  top(),
  { label: 'Offers', fields: [f.list('offers', 'Offers', 'Offer', [
    f.text('title', 'Name', { required: true }), f.text('short', 'Short description', { admin: { description: 'Used on the home page and by search engines.' } }), f.text('quote', 'What the customer says'), f.area('text', 'Text'),
    f.list('items', 'What you get', 'Line', [f.text('text', 'Line')], 'text'), f.area('expect', 'What to expect'), f.link('primary', 'Button'), f.link('secondary', 'Link'), f.picture(),
  ], 'title')] },
  { label: 'How it goes', fields: [f.text('stepsTitle', 'Heading'), f.list('steps', 'Steps', 'Step', [f.text('title', 'Heading'), f.area('text', 'Text')], 'title')] },
  { label: 'Won’t promise', fields: [f.text('noTitle', 'Heading'), f.list('no', 'Lines', 'Line', [f.text('text', 'Line')], 'text')] },
])

export const WorkPage = page('work-page', 'Work', '/work/', [top([f.text('allLabel', 'Word for the “All” filter', { defaultValue: 'All' })])])
export const BlogPage = page('blog-page', 'Blog', '/blog/', [top(), { label: 'Rest of the page', fields: [
  { type: 'row', fields: [f.text('allLabel', 'Word for the “All” filter', { defaultValue: 'All' }), f.text('searchLabel', 'Search label', { defaultValue: 'Search' })] },
  { name: 'empty', label: 'When nothing is found', type: 'group', fields: [f.text('title', 'Heading'), f.text('text', 'Text'), f.text('button', 'Button')] },
  f.text('relatedTitle', 'Heading above related posts'), f.area('authorNote', 'About the writer'), strip] }])
export const MediaPage = page('media-page', 'Media', '/media/', [top(), { label: 'Speaking', fields: [{ name: 'stage', label: false, type: 'group', fields: [f.text('title', 'Heading'), f.area('text', 'Text'), f.link('button', 'Button'), f.list('topics', 'Topics', 'Topic', [f.text('text', 'Topic')], 'text')] }] }])
export const LabPage = page('lab-page', 'Lab', '/lab/', [
  { label: 'Top', fields: [f.text('title', 'Heading', { required: true }), f.area('text', 'Text under it'), f.link('button', 'Button')] },
  { label: 'Experiments', fields: [f.list('items', 'Experiments', 'Experiment', [f.text('kind', 'Kind'), f.text('title', 'Title', { required: true }), f.area('text', 'Text'), f.text('verdict', 'Verdict'), f.link('link', 'Link (optional)'), f.picture()], 'title')] },
  { label: 'End', fields: [strip] },
])
export const BooksPage = page('books-page', 'Books', '/books/', [
  { label: 'Top', fields: [f.text('title', 'Heading', { required: true }), f.area('text', 'Text under it')] },
  { label: 'Books', fields: [f.list('shelves', 'Shelves', 'Shelf', [
    f.text('title', 'Shelf name', { required: true }),
    f.list('books', 'Books', 'Book', [
      { type: 'row', fields: [f.text('title', 'Title', { required: true }), f.text('author', 'Author', { required: true })] },
      f.area('note', 'Why I recommend it', 'One or two sentences. Leave empty to show only the book.', 2),
      f.url('url', 'Link (optional)'),
      { name: 'cover', label: 'Cover picture (optional)', type: 'upload', relationTo: 'media', admin: { description: 'Without one, the site draws a cover.' } },
    ], 'title'),
  ], 'title')] },
  { label: 'End', fields: [strip] },
])
export const ContactPage = page('contact-page', 'Contact', '/contact/', [
  { label: 'Top', fields: [f.text('title', 'Heading', { required: true }), f.area('text', 'Text'), f.text('emailLead', 'Words before the email address')] },
  { label: 'What happens next', fields: [f.text('stepsTitle', 'Heading'), f.list('steps', 'Steps', 'Step', [f.text('title', 'Heading'), f.area('text', 'Text')], 'title')] },
])
export const NotFoundPage = page('not-found-page', 'Page not found', '/page-not-found/', [{ label: 'Page', fields: [f.text('title', 'Heading', { required: true }), f.area('text', 'Text'), f.link('primary', 'Button'), f.link('secondary', 'Link'), f.picture('image', 'Picture in the dark')] }])

export const Site = settings('site', 'Site details and search', [
  { type: 'tabs', tabs: [
    { label: 'Who', fields: [
      f.text('name', 'Name', { required: true }), f.text('jobTitle', 'Job title'), f.area('about', 'About, in two sentences', 'Used by search engines, AI assistants and as the default author note.'),
      { type: 'row', fields: [{ name: 'email', label: 'Public email', type: 'email', required: true }, f.text('city', 'City'), f.text('country', 'Country code', { maxLength: 2 })] },
      f.text('place', 'Where you are, in the footer', { admin: { description: 'Such as Delhi, India, Asia, Earth. Leave empty to show the country.' } }),
      { type: 'row', fields: [f.text('languages', 'Languages', { hasMany: true, admin: { description: 'Codes, such as en, hi, pa.' } } as never), f.text('knowsAbout', 'Known for', { hasMany: true } as never)] },
      f.list('socials', 'Social profiles', 'Profile', [{ type: 'row', fields: [f.text('label', 'Name', { required: true, admin: { description: 'The icon is chosen from the link.' } }), f.url('url', 'Link', true)] }], 'label'),
    ] },
    { label: 'Search engines', fields: [
      { name: 'indexing', label: 'Let search engines list this site', type: 'checkbox', defaultValue: true, admin: { description: 'Only ever applies on the real domain. Test addresses are always kept out of search.' } },
      { name: 'shareImage', label: 'Default share picture', type: 'upload', relationTo: 'media', admin: { description: 'Shown when a page without its own picture is shared. 1200 x 630 works best.' } },
      { type: 'row', fields: [f.text('googleVerification', 'Google Search Console code'), f.text('bingVerification', 'Bing Webmaster code')] },
    ] },
    { label: 'Visitor counting', description: 'Visitors are asked first, and nothing loads until they say yes.', fields: [
      { type: 'row', fields: [
        f.text('ga4', 'Google Analytics ID', { validate: (v: unknown) => (!v || /^G-[A-Z0-9]+$/.test(String(v)) ? true : 'Looks like G-XXXXXXX') } as never),
        f.text('clarity', 'Microsoft Clarity ID', { validate: (v: unknown) => (!v || /^[a-z0-9]+$/i.test(String(v)) ? true : 'Letters and numbers only') } as never),
      ] },
    ] },
  ] },
])

const links = (name: string, label: string) => f.list(name, label, 'Link', [{ type: 'row', fields: [f.text('label', 'Words', { required: true }), f.url('url', 'Goes to', true)] }], 'label')
export const Navigation = settings('navigation', 'Menu and footer', [
  links('main', 'Main menu'), f.link('button', 'Menu button'),
  { type: 'collapsible', label: 'Phone menu', fields: [links('extra', 'Extra links on phones'), f.link('phoneButton', 'Big button')] },
  { type: 'collapsible', label: 'Footer', fields: [links('footerFirst', 'Links before social profiles'), links('footerLast', 'Links after social profiles')] },
])

export const FormSettings = settings('form-settings', 'Contact form', [
  { type: 'tabs', tabs: [
    { label: 'Questions', fields: [
      { type: 'row', fields: [f.text('nameLabel', 'Name'), f.text('emailLabel', 'Email'), f.text('messageLabel', 'Message')] },
      { type: 'row', fields: [f.text('topicLabel', 'Topic question'), f.text('topics', 'Topic choices', { hasMany: true } as never)] },
      { type: 'row', fields: [f.text('moreLabel', 'Opens budget and timing'), f.text('budgetLabel', 'Budget'), f.text('timingLabel', 'Timing')] },
      { type: 'row', fields: [f.text('button', 'Button'), f.text('sending', 'Button while sending')] },
      f.link('privacy', 'Privacy link'), f.text('privacyNote', 'Line beside the button'),
    ] },
    { label: 'Answers', fields: [
      f.text('doneTitle', 'Thank you heading'), f.area('doneText', 'Thank you text'),
      { name: 'errors', label: 'When something is missing', type: 'group', fields: [f.text('name', 'No name'), f.text('email', 'Wrong email'), f.text('message', 'No message'), f.text('failed', 'Could not send')] },
    ] },
    { label: '“Your turn” board', description: 'The form at the bottom of Home, About, Capabilities and Work.', fields: [f.text('boardTitle', 'Heading'), f.text('boardEmailLead', 'Words before the email address')] },
    { label: 'Alerts', fields: [{ name: 'notify', label: 'Email new enquiries to', type: 'email', admin: { description: 'Every enquiry is saved in the Inbox either way. Emails also need a Resend key in Vercel.' } }] },
  ] },
], 'Inbox')

export const globals = [Home, About, Capabilities, WorkPage, BlogPage, MediaPage, LabPage, BooksPage, ContactPage, NotFoundPage, FormSettings, Site, Navigation]
