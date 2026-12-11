import type { CollectionConfig } from 'payload'
import { adminFieldOnly, isAdmin, isLoggedIn, ROLE_OPTIONS } from '@/access/roles'

export const Users: CollectionConfig = {
  slug: 'users',
  labels: { singular: 'Staff account', plural: 'Staff accounts' },
  admin: {
    useAsTitle: 'name',
    defaultColumns: ['name', 'email', 'role'],
    group: 'People',
    description: 'People who can log in to this portal.',
  },
  auth: true,
  hooks: {
    beforeChange: [
      // The very first account must be an Admin, otherwise nobody could ever manage staff accounts.
      async ({ data, operation, req }) => {
        if (operation !== 'create') return data
        const { totalDocs } = await req.payload.count({ collection: 'users', overrideAccess: true, req })
        if (totalDocs === 0) return { ...data, role: 'admin' }
        return data
      },
    ],
  },
  access: {
    admin: isLoggedIn,
    // Admins see everyone; other staff only see their own account.
    read: (args) => (isAdmin(args) ? true : args.req.user ? { id: { equals: args.req.user.id } } : false),
    create: (args) => isAdmin(args),
    delete: (args) => isAdmin(args),
    update: (args) => (isAdmin(args) ? true : args.req.user ? { id: { equals: args.req.user.id } } : false),
  },
  fields: [
    {
      name: 'name',
      type: 'text',
      admin: { description: 'How this person is shown in the portal, e.g. "Ada".' },
    },
    {
      name: 'role',
      type: 'select',
      required: true,
      defaultValue: 'editor',
      options: ROLE_OPTIONS,
      saveToJWT: true,
      access: { create: adminFieldOnly, update: adminFieldOnly },
      admin: {
        description: 'Decides what this person can see and change. Only an Admin can change this.',
      },
    },
  ],
}
