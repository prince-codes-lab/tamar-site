import type { CollectionConfig } from 'payload'
import { anyone, staffOnly } from '@/access/roles'
import { revalidateAll } from '@/lib/revalidate'

export const FAQs: CollectionConfig = {
  slug: 'faqs',
  labels: { singular: 'Question', plural: 'Questions & answers' },
  admin: {
    useAsTitle: 'question',
    group: 'Website',
    defaultColumns: ['question', 'category', 'order'],
    description: 'Common questions. Each one appears wherever a page shows its group.',
  },
  defaultSort: 'order',
  access: { read: anyone, create: staffOnly, update: staffOnly, delete: staffOnly },
  hooks: { afterChange: [revalidateAll] },
  fields: [
    { name: 'question', type: 'text', required: true },
    { name: 'answer', type: 'richText', required: true },
    {
      name: 'category',
      type: 'select',
      required: true,
      defaultValue: 'support',
      options: [
        { label: 'Getting support', value: 'support' },
        { label: 'Getting involved', value: 'involved' },
        { label: 'General', value: 'general' },
      ],
    },
    { name: 'order', type: 'number', defaultValue: 1, admin: { position: 'sidebar', description: 'Lower numbers show first.' } },
  ],
}
