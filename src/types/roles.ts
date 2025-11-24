/**
 * User role types for the application
 */
export enum UserRole {
  SUPERADMIN = 'superadmin',
  ADMIN = 'admin',
  USER = 'user',
}

/**
 * Type guard to check if a value is a valid UserRole
 */
export function isValidRole(role: string): role is UserRole {
  return Object.values(UserRole).includes(role as UserRole)
}

/**
 * Get role display name
 */
export function getRoleDisplayName(role: UserRole): string {
  const displayNames: Record<UserRole, string> = {
    [UserRole.SUPERADMIN]: 'Super Admin',
    [UserRole.ADMIN]: 'Admin',
    [UserRole.USER]: 'User',
  }
  return displayNames[role]
}
