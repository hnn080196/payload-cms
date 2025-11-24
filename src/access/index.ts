import type { Access } from 'payload'

/**
 * Check if user is a superadmin
 */
export const isSuperAdmin: Access = ({ req: { user } }) => {
  return user?.role === 'superadmin'
}

/**
 * Check if user is an admin or superadmin
 */
export const isAdmin: Access = ({ req: { user } }) => {
  return user?.role === 'admin' || user?.role === 'superadmin'
}

/**
 * Check if user is authenticated (any role)
 */
export const isAuthenticated: Access = ({ req: { user } }) => {
  return Boolean(user)
}
