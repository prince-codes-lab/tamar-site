import type { GlobalConfig } from 'payload'
import { anyone, staffOnly } from '@/access/roles'
import { revalidateGlobal } from '@/lib/revalidate'

export const Donation: GlobalConfig = {
  slug: 'donation',
  label: 'Donation details',
  admin: { group: 'Settings', description: 'Shown wherever a page has a "Donate details" section.' },
  access: { read: anyone, update: staffOnly },
  hooks: { afterChange: [revalidateGlobal] },
  fields: [
    { name: 'intro', type: 'richText', label: 'Introduction' },
    {
      name: 'bankDetails',
      type: 'array',
      label: 'Bank details',
      admin: { description: 'One line each, e.g. "Bank" → "First Bank".' },
      fields: [
        { name: 'label', type: 'text', required: true },
        { name: 'value', type: 'text', required: true },
      ],
    },
    { name: 'otherWays', type: 'richText', label: 'Other ways to give' },
  ],
}
