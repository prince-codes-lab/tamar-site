import type { CollectionConfig } from 'payload'
import { readPublishedOrStaff, staffOnly } from '@/access/roles'

// Minimal version — completed in Task 4 (blocks, slug rules, drafts, live preview).
export const Pages: CollectionConfig = {
  slug: 'pages',
  admin: { useAsTitle: 'title', group: 'Website' },
  access: { read: readPublishedOrStaff, create: staffOnly, update: staffOnly, delete: staffOnly },
  versions: { drafts: true },
  fields: [
    { name: 'title', type: 'text', required: true },
    { name: 'slug', type: 'text', required: true, unique: true, index: true },
  ],
}
