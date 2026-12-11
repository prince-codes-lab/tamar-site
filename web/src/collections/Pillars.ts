import type { CollectionConfig } from 'payload'
import { anyone, staffOnly } from '@/access/roles'
import { revalidateAll } from '@/lib/revalidate'

export const PILLAR_ICONS = [
  { label: 'Heart (physical wholeness)', value: 'heart' },
  { label: 'Mind (emotional restoration)', value: 'mind' },
  { label: 'Scales (legal & justice)', value: 'scales' },
  { label: 'People (community rebuilding)', value: 'community' },
] as const

export const Pillars: CollectionConfig = {
  slug: 'pillars',
  labels: { singular: 'Pillar', plural: 'What we do (pillars)' },
  admin: {
    useAsTitle: 'name',
    group: 'Website',
    defaultColumns: ['name', 'order'],
    description: 'Our areas of support. They appear on the home page and on "How we help".',
  },
  defaultSort: 'order',
  access: { read: anyone, create: staffOnly, update: staffOnly, delete: staffOnly },
  hooks: { afterChange: [revalidateAll] },
  fields: [
    { name: 'name', type: 'text', required: true },
    { name: 'icon', type: 'select', required: true, defaultValue: 'heart', options: [...PILLAR_ICONS] },
    { name: 'summary', type: 'textarea', required: true, admin: { description: 'One or two sentences for the card.' } },
    { name: 'description', type: 'richText', admin: { description: 'The fuller explanation, shown on "How we help".' } },
    {
      name: 'offers',
      type: 'array',
      label: 'What we offer',
      fields: [{ name: 'item', type: 'text', required: true }],
    },
    { name: 'order', type: 'number', defaultValue: 1, admin: { position: 'sidebar', description: 'Lower numbers show first.' } },
  ],
}
