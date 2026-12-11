import type { CollectionConfig } from 'payload'
import { readPublishedOrStaff, staffOnly } from '@/access/roles'
import { formatSlugHook } from '@/lib/slug'
import { revalidatePost } from '@/lib/revalidate'

const siteUrl = () => process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000'

export const Posts: CollectionConfig = {
  slug: 'posts',
  labels: { singular: 'News or story', plural: 'News & stories' },
  admin: {
    useAsTitle: 'title',
    group: 'Website',
    defaultColumns: ['title', 'publishedDate', '_status'],
    livePreview: { url: ({ data }) => `${siteUrl()}/next/preview?path=${encodeURIComponent(`/news/${data?.slug ?? ''}`)}` },
  },
  defaultSort: '-publishedDate',
  access: { read: readPublishedOrStaff, create: staffOnly, update: staffOnly, delete: staffOnly },
  versions: { drafts: { schedulePublish: true }, maxPerDoc: 25 },
  hooks: { afterChange: [revalidatePost] },
  fields: [
    { name: 'title', type: 'text', required: true },
    {
      name: 'slug',
      type: 'text',
      label: 'Web address',
      unique: true,
      index: true,
      required: true,
      hooks: { beforeValidate: [formatSlugHook('title')] },
      admin: { position: 'sidebar', description: 'Filled in for you from the title.' },
    },
    {
      name: 'publishedDate',
      type: 'date',
      defaultValue: () => new Date().toISOString(),
      admin: { position: 'sidebar', date: { pickerAppearance: 'dayOnly' } },
    },
    { name: 'excerpt', type: 'textarea', admin: { description: 'A short summary for the news list.' } },
    { name: 'cover', type: 'upload', relationTo: 'media', admin: { description: 'A calm, hopeful image (optional).' } },
    {
      name: 'contentNote',
      type: 'textarea',
      label: 'Content note (optional)',
      admin: {
        description:
          "Shown before the story so readers can choose, e.g. 'mentions of abuse'. Add one whenever a story touches on difficult experiences.",
      },
    },
    { name: 'body', type: 'richText' },
  ],
}
