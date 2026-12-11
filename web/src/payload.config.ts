import { postgresAdapter } from '@payloadcms/db-postgres'
import { lexicalEditor } from '@payloadcms/richtext-lexical'
import { vercelBlobStorage } from '@payloadcms/storage-vercel-blob'
import { nodemailerAdapter } from '@payloadcms/email-nodemailer'
import path from 'path'
import { buildConfig } from 'payload'
import { fileURLToPath } from 'url'
import sharp from 'sharp'

import { Users } from './collections/Users'
import { Media } from './collections/Media'
import { Pages } from './collections/Pages'
import { Pillars } from './collections/Pillars'
import { FAQs } from './collections/FAQs'
import { Team } from './collections/Team'
import { Posts } from './collections/Posts'
import { Submissions } from './collections/Submissions'
import { ContactSettings } from './globals/ContactSettings'
import { Header } from './globals/Header'
import { Footer } from './globals/Footer'
import { Donation } from './globals/Donation'
import { SEO } from './globals/SEO'

const filename = fileURLToPath(import.meta.url)
const dirname = path.dirname(filename)

export default buildConfig({
  serverURL: process.env.NEXT_PUBLIC_SITE_URL || '',
  admin: {
    user: Users.slug,
    importMap: {
      baseDir: path.resolve(dirname),
    },
    meta: {
      titleSuffix: ' — Dear Tamar',
      icons: [{ rel: 'icon', type: 'image/svg+xml', url: '/brand/dear-tamar-icon.svg' }],
    },
    components: {
      graphics: { Logo: '/admin/Logo', Icon: '/admin/Icon' },
      beforeDashboard: ['/admin/Dashboard'],
      views: { help: { Component: '/admin/HelpView', path: '/help' } },
    },
    livePreview: {
      breakpoints: [
        { label: 'Phone', name: 'mobile', width: 390, height: 844 },
        { label: 'Tablet', name: 'tablet', width: 820, height: 1180 },
        { label: 'Computer', name: 'desktop', width: 1440, height: 900 },
      ],
    },
  },
  collections: [Pages, Posts, Pillars, FAQs, Team, Media, Submissions, Users],
  globals: [ContactSettings, Header, Footer, Donation, SEO],
  editor: lexicalEditor(),
  // SMTP in production; without SMTP_HOST emails are printed to the console (dev/test).
  ...(process.env.SMTP_HOST
    ? {
        email: nodemailerAdapter({
          defaultFromAddress: process.env.EMAIL_FROM || 'no-reply@example.org',
          defaultFromName: 'Dear Tamar website',
          transportOptions: {
            host: process.env.SMTP_HOST,
            port: Number(process.env.SMTP_PORT || 587),
            auth: { user: process.env.SMTP_USER, pass: process.env.SMTP_PASS },
          },
        }),
      }
    : {}),
  secret: process.env.PAYLOAD_SECRET || '',
  typescript: {
    outputFile: path.resolve(dirname, 'payload-types.ts'),
  },
  db: postgresAdapter({
    pool: {
      connectionString: process.env.DATABASE_URI || '',
    },
  }),
  sharp,
  plugins: [
    // Uploads go to Vercel Blob in production; without a token they stay on local disk (dev/test).
    vercelBlobStorage({
      enabled: Boolean(process.env.BLOB_READ_WRITE_TOKEN),
      collections: { media: true },
      token: process.env.BLOB_READ_WRITE_TOKEN || '',
    }),
  ],
})
