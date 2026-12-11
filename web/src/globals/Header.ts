import type { Field, GlobalConfig } from 'payload'
import { anyone, staffOnly } from '@/access/roles'
import { revalidateGlobal } from '@/lib/revalidate'

/** A link that points at one of our pages, or at a web address. Reused by header and footer. */
export const linkFields: Field[] = [
  { name: 'label', type: 'text', required: true, admin: { description: 'The words people see' } },
  {
    name: 'type',
    type: 'radio',
    defaultValue: 'page',
    options: [
      { label: 'One of our pages', value: 'page' },
      { label: 'A web address', value: 'url' },
    ],
    admin: { layout: 'horizontal' },
  },
  {
    name: 'page',
    type: 'relationship',
    relationTo: 'pages',
    admin: { condition: (_, s) => s?.type !== 'url' },
  },
  {
    name: 'url',
    type: 'text',
    admin: { condition: (_, s) => s?.type === 'url', description: 'e.g. /news or https://…' },
  },
]

export const Header: GlobalConfig = {
  slug: 'header',
  label: 'Menu & quick exit',
  admin: { group: 'Settings', description: 'The menu at the top of every page, and the "Leave this site" button.' },
  access: { read: anyone, update: staffOnly },
  hooks: { afterChange: [revalidateGlobal] },
  fields: [
    {
      name: 'navItems',
      type: 'array',
      label: 'Menu items',
      maxRows: 7,
      admin: { description: 'Drag to reorder. Keep it short — five or six items is plenty.' },
      fields: linkFields,
    },
    {
      name: 'quickExitLabel',
      type: 'text',
      required: true,
      defaultValue: 'Leave this site',
      admin: { description: 'The words on the quick-exit button.' },
    },
    {
      name: 'quickExitUrl',
      type: 'text',
      required: true,
      defaultValue: 'https://www.bbc.com/weather',
      admin: {
        description:
          'Where the quick-exit button takes someone. Choose an ordinary, everyday website (weather, news).',
      },
    },
  ],
}
