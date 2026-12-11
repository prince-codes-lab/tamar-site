import type { CollectionConfig } from 'payload'
import { anyone, staffOnly } from '@/access/roles'
import { revalidateAll } from '@/lib/revalidate'

export const Team: CollectionConfig = {
  slug: 'team',
  labels: { singular: 'Team member', plural: 'Team' },
  admin: { useAsTitle: 'name', group: 'People', defaultColumns: ['name', 'role', 'order'] },
  defaultSort: 'order',
  access: { read: anyone, create: staffOnly, update: staffOnly, delete: staffOnly },
  hooks: { afterChange: [revalidateAll] },
  fields: [
    { name: 'name', type: 'text', required: true },
    { name: 'role', type: 'text', admin: { description: 'e.g. "Legal Advocate"' } },
    { name: 'photo', type: 'upload', relationTo: 'media', admin: { description: 'Optional. Only with the person’s permission.' } },
    { name: 'bio', type: 'textarea' },
    { name: 'order', type: 'number', defaultValue: 1, admin: { position: 'sidebar', description: 'Lower numbers show first.' } },
  ],
}
