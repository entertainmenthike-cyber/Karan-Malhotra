import type { Access, FieldAccess } from 'payload'

type WithRole = { id: number | string; role?: string | null }
const role = (user: unknown) => (user as WithRole | null)?.role

export const isAdmin: Access = ({ req }) => role(req.user) === 'admin'
export const isAdminField: FieldAccess = ({ req }) => role(req.user) === 'admin'
export const isSignedIn: Access = ({ req }) => Boolean(req.user)
export const nobody: Access = () => false

/** Admins manage everyone; anyone else only sees and edits their own account. */
export const adminOrSelf: Access = ({ req }) => {
  if (!req.user) return false
  return role(req.user) === 'admin' ? true : { id: { equals: req.user.id } }
}

/** Admins can remove accounts, but never the one they are using. */
export const adminNotSelf: Access = ({ req }) =>
  role(req.user) === 'admin' ? { id: { not_equals: req.user!.id } } : false
