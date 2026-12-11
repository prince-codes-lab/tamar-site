import type { CollectionConfig } from 'payload'
import { readPublishedOrStaff, staffOnly } from '@/access/roles'
import { allBlocks } from '@/blocks'
import { formatSlugHook, validateSlug } from '@/lib/slug'
import { revalidatePage, revalidatePageDelete } from '@/lib/revalidate'

import { siteUrl } from '@/lib/siteUrl'

const pagePath = (slug?: string | null) => (!slug || slug === 'home' ? '/' : `/${slug}`)

export const Pages: CollectionConfig = {
  slug: 'pages',
  labels: { singular: 'Page', plural: 'Pages' },
  admin: {
    useAsTitle: 'title',
    group: 'Website',
    defaultColumns: ['title', 'slug', '_status', 'updatedAt'],
    description:
      'Every page of the website. Add, remove and reorder sections; press "Publish" when you are happy.',
    livePreview: { url: ({ data }) => `${siteUrl()}/next/preview?path=${encodeURIComponent(pagePath(data?.slug as string))}` },
    preview: (doc) => `${siteUrl()}/next/preview?path=${encodeURIComponent(pagePath(doc?.slug as string))}`,
  },
  access: { read: readPublishedOrStaff, create: staffOnly, update: staffOnly, delete: staffOnly },
  versions: { drafts: { schedulePublish: true, autosave: { interval: 1500 } }, maxPerDoc: 25 },
  hooks: { afterChange: [revalidatePage], afterDelete: [revalidatePageDelete] },
  fields: [
    {
      name: 'title',
      type: 'text',
      required: true,
      admin: { description: 'The page name, e.g. "Get support".' },
    },
    {
      name: 'slug',
      type: 'text',
      label: 'Web address',
      unique: true,
      index: true,
      required: true,
      hooks: { beforeValidate: [formatSlugHook('title')] },
      validate: (value: unknown) => validateSlug(value),
      admin: {
        position: 'sidebar',
        description: 'The end of the web address. "home" is the front page. Filled in for you from the title.',
      },
    },
    {
      name: 'layout',
      type: 'blocks',
      label: 'Sections',
      blocks: allBlocks,
      admin: { description: 'The sections of this page, top to bottom. Drag to reorder.' },
    },
    {
      name: 'meta',
      type: 'group',
      label: 'Search & sharing (optional)',
      admin: { description: 'How this page appears in Google and when shared. Leave empty to use the defaults.' },
      fields: [
        {
          name: 'title',
          type: 'text',
          admin: { description: 'The title in the browser tab and on Google. "· Dear Tamar" is added for you.' },
        },
        { name: 'description', type: 'textarea' },
        {
          name: 'image',
          type: 'upload',
          relationTo: 'media',
          admin: { description: 'The picture shown when this page is shared.' },
        },
      ],
    },
  ],
}
