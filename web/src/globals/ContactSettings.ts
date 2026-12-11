import type { GlobalConfig } from 'payload'
import { anyone, staffOnly } from '@/access/roles'
import { revalidateGlobal } from '@/lib/revalidate'

export const ContactSettings: GlobalConfig = {
  slug: 'contact-settings',
  label: 'Contact details & hours',
  admin: {
    group: 'Settings',
    description:
      'Change these once and they update everywhere on the website. Leave a box empty to hide that option.',
  },
  access: { read: anyone, update: staffOnly },
  hooks: { afterChange: [revalidateGlobal] },
  fields: [
    {
      name: 'whatsapp',
      type: 'text',
      label: 'WhatsApp number',
      admin: { description: 'Include the country code, e.g. +234 803 000 0000.' },
    },
    {
      name: 'phone',
      type: 'text',
      label: 'Phone number',
      admin: { description: 'The number survivors can call, e.g. +234 803 000 0000.' },
    },
    {
      name: 'email',
      type: 'text',
      label: 'Email address',
      admin: { description: 'e.g. hello@deartamar.org' },
    },
    {
      name: 'hours',
      type: 'textarea',
      label: 'When someone is available',
      admin: { description: 'Plain words, e.g. "Monday to Friday, 9am to 5pm. Messages answered within one working day."' },
    },
    {
      name: 'emergencyNumbers',
      type: 'array',
      label: 'Emergency numbers',
      admin: { description: 'Shown in the footer and on Get support for anyone in immediate danger.' },
      fields: [
        { name: 'label', type: 'text', required: true, admin: { description: 'e.g. "Police"' } },
        { name: 'number', type: 'text', required: true },
      ],
    },
    {
      name: 'address',
      type: 'textarea',
      label: 'Address (optional)',
      admin: { description: 'Only add this if it is safe to share publicly.' },
    },
    {
      name: 'socials',
      type: 'array',
      label: 'Social media links',
      fields: [
        {
          name: 'platform',
          type: 'select',
          required: true,
          options: ['Instagram', 'Facebook', 'X', 'LinkedIn', 'YouTube', 'TikTok'],
        },
        { name: 'url', type: 'text', required: true, admin: { description: 'The full web address' } },
      ],
    },
  ],
}
