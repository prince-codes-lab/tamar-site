import type { GlobalConfig } from 'payload'
import { anyone, staffOnly } from '@/access/roles'
import { revalidateGlobal } from '@/lib/revalidate'

export const SEO: GlobalConfig = {
  slug: 'seo',
  label: 'Search & sharing',
  admin: {
    group: 'Settings',
    description: 'How the website appears in Google and when a link is shared on WhatsApp or social media.',
  },
  access: { read: anyone, update: staffOnly },
  hooks: { afterChange: [revalidateGlobal] },
  fields: [
    { name: 'siteTitle', type: 'text', defaultValue: 'Dear Tamar' },
    {
      name: 'description',
      type: 'textarea',
      admin: { description: 'One or two sentences, under 160 characters.' },
    },
    {
      name: 'shareImage',
      type: 'upload',
      relationTo: 'media',
      admin: { description: 'Shown when a link is shared. Best size: 1200 × 630.' },
    },
  ],
}
