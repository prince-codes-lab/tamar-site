import type { GlobalConfig } from 'payload'
import { anyone, staffOnly } from '@/access/roles'
import { revalidateGlobal } from '@/lib/revalidate'
import { linkFields } from './Header'

export const Footer: GlobalConfig = {
  slug: 'footer',
  label: 'Footer',
  admin: { group: 'Settings', description: 'The navy section at the bottom of every page.' },
  access: { read: anyone, update: staffOnly },
  hooks: { afterChange: [revalidateGlobal] },
  fields: [
    {
      name: 'blurb',
      type: 'textarea',
      label: 'Short message',
      admin: { description: 'One or two sentences under the logo.' },
    },
    {
      name: 'columns',
      type: 'array',
      label: 'Link columns',
      maxRows: 3,
      fields: [
        { name: 'heading', type: 'text', required: true },
        { name: 'links', type: 'array', fields: linkFields },
      ],
    },
    {
      name: 'motto',
      type: 'text',
      defaultValue: 'the story continues…',
      admin: { description: 'Shown in elegant italic type.' },
    },
  ],
}
