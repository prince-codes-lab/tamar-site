import type { CollectionConfig } from 'payload'
import { anyone, staffOnly } from '@/access/roles'

export const Media: CollectionConfig = {
  slug: 'media',
  labels: { singular: 'Image', plural: 'Images & files' },
  admin: {
    group: 'Website',
    description:
      'Photos and images used on the website. Please choose calm, hopeful images — never images of distress.',
  },
  access: { read: anyone, create: staffOnly, update: staffOnly, delete: staffOnly },
  fields: [
    {
      name: 'alt',
      type: 'text',
      required: true,
      label: 'Image description',
      admin: { description: "Describe the image for someone who can't see it, e.g. \"Sunlight on a calm river\"." },
    },
  ],
  upload: {
    mimeTypes: ['image/*', 'application/pdf'],
    imageSizes: [
      { name: 'card', width: 768, formatOptions: { format: 'webp', options: { quality: 80 } } },
      { name: 'hero', width: 1600, formatOptions: { format: 'webp', options: { quality: 80 } } },
      { name: 'og', width: 1200, height: 630, position: 'centre', formatOptions: { format: 'jpeg', options: { quality: 85 } } },
    ],
    adminThumbnail: 'card',
    focalPoint: true,
  },
}
