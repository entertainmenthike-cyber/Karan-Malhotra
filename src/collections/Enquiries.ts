import type { CollectionConfig, Field } from 'payload'
import { isAdmin, nobody } from '../access'

const said = (name: string, label: string, type: 'text' | 'textarea' | 'email' = 'text'): Field =>
  ({ name, label, type, admin: { readOnly: true, ...(type === 'textarea' ? { rows: 8 } : {}) } }) as Field

export const Enquiries: CollectionConfig = {
  slug: 'enquiries',
  labels: { singular: 'Enquiry', plural: 'Enquiries' },
  admin: {
    group: 'Inbox', useAsTitle: 'name', defaultColumns: ['name', 'email', 'topic', 'status', 'createdAt'],
    listSearchableFields: ['name', 'email', 'message'], description: 'Everything sent through the contact forms.',
    hidden: ({ user }) => (user as { role?: string } | null)?.role !== 'admin',
  },
  defaultSort: '-createdAt',
  // Only the contact form's own server code can add one. The public API cannot read, add or change them.
  access: { create: nobody, read: isAdmin, update: isAdmin, delete: isAdmin },
  fields: [
    { type: 'row', fields: [said('name', 'Name'), said('email', 'Email', 'email')] },
    { name: 'reply', type: 'ui', admin: { components: { Field: '@/components/admin/ReplyButton#ReplyButton' } } },
    said('message', 'What is stuck', 'textarea'),
    { type: 'row', fields: [said('topic', 'About'), said('budget', 'Budget'), said('timing', 'Timing')] },
    { type: 'row', fields: [said('page', 'Sent from page'), said('source', 'Came to the site from')] },
    { name: 'status', type: 'select', required: true, defaultValue: 'new', index: true, admin: { position: 'sidebar' },
      options: [{ value: 'new', label: 'New' }, { value: 'read', label: 'Read' }, { value: 'replied', label: 'Replied' }, { value: 'won', label: 'Became work' }, { value: 'closed', label: 'Closed' }, { value: 'spam', label: 'Spam' }] },
    { name: 'notes', label: 'Private notes', type: 'textarea', admin: { position: 'sidebar', rows: 6 } },
    // A scrambled code, used only to slow down repeat senders. It cannot be turned back into an address.
    { name: 'sender', type: 'text', index: true, admin: { hidden: true } },
  ],
}
