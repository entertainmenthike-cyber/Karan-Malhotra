import { Forbidden, ValidationError, type CollectionConfig } from 'payload'
import { adminNotSelf, adminOrSelf, isAdmin, isAdminField, isSignedIn } from '../access'

const production = process.env.NODE_ENV === 'production'

export const Users: CollectionConfig = {
  slug: 'users',
  labels: { singular: 'Person', plural: 'People with access' },
  admin: { group: 'Settings', useAsTitle: 'name', defaultColumns: ['name', 'email', 'role'] },
  auth: {
    tokenExpiration: 60 * 60 * 8,
    maxLoginAttempts: 5,
    lockTime: 15 * 60 * 1000,
    useSessions: true,
    removeTokenFromResponses: true,
    cookies: { secure: production, sameSite: 'Lax' },
  },
  access: { create: isAdmin, read: adminOrSelf, update: adminOrSelf, delete: adminNotSelf, unlock: isAdmin, admin: ({ req }) => Boolean(req.user) },
  hooks: {
    beforeValidate: [({ data }) => {
      const password = data?.password
      if (typeof password === 'string' && password.length < 12)
        throw new ValidationError({ collection: 'users', errors: [{ path: 'password', message: 'Use at least 12 characters.' }] })
      return data
    }],
    beforeChange: [({ data, operation, req }) => {
      // Payload lets whoever opens a brand new site first create the owner account.
      // Here the first account only ever comes from the seed, on the server.
      if (operation === 'create' && !req.user && req.payloadAPI !== 'local') throw new Forbidden(req.t)
      return data
    }],
  },
  fields: [
    { name: 'name', type: 'text', required: true },
    {
      name: 'role', type: 'select', required: true, defaultValue: 'editor', saveToJWT: true,
      options: [{ value: 'admin', label: 'Admin: everything, including enquiries and people' }, { value: 'editor', label: 'Editor: writes and publishes content' }],
      access: { create: isAdminField, update: isAdminField, read: isSignedIn as never },
    },
  ],
}
