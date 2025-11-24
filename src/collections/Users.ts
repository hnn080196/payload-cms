import type { CollectionConfig } from 'payload'
import { isSuperAdmin } from '../access'
import { UserRole, getRoleDisplayName } from '../types/roles'

export const Users: CollectionConfig = {
  slug: 'users',
  admin: {
    useAsTitle: 'email',
  },
  auth: true,
  fields: [
    {
      name: 'role',
      type: 'select',
      required: true,
      defaultValue: UserRole.USER,
      options: [
        {
          label: getRoleDisplayName(UserRole.SUPERADMIN),
          value: UserRole.SUPERADMIN,
        },
        {
          label: getRoleDisplayName(UserRole.ADMIN),
          value: UserRole.ADMIN,
        },
        {
          label: getRoleDisplayName(UserRole.USER),
          value: UserRole.USER,
        },
      ],
      access: {
        // Only superadmins can create or update the role field
        create: isSuperAdmin,
        update: isSuperAdmin,
      },
    },
  ],
}
