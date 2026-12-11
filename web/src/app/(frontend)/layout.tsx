import React from 'react'
import type { Metadata } from 'next'
import { Inter, Playfair_Display } from 'next/font/google'
import './globals.css'
import { getGlobals, getPayloadClient } from '@/lib/getPageData'
import { SiteHeader } from '@/components/SiteHeader'
import { SiteFooter } from '@/components/SiteFooter'
import { QuickExit } from '@/components/QuickExit'
import { SkipLink } from '@/components/SkipLink'
import { siteUrl } from '@/lib/siteUrl'

// Self-hosted at build time by next/font: no runtime requests to Google (privacy).
const playfair = Playfair_Display({ subsets: ['latin'], variable: '--font-playfair', display: 'swap' })
const inter = Inter({ subsets: ['latin'], variable: '--font-inter', display: 'swap' })

export async function generateMetadata(): Promise<Metadata> {
  const payload = await getPayloadClient()
  const seo = (await payload.findGlobal({ slug: 'seo', depth: 1 })) as any
  const siteTitle = seo?.siteTitle || 'Dear Tamar'
  const description =
    seo?.description ||
    'Dear Tamar supports survivors of sexual violence, whoever you are, toward healing and wholeness — body, mind and spirit.'
  const shareImage = seo?.shareImage?.sizes?.og?.url || seo?.shareImage?.url
  return {
    metadataBase: new URL(siteUrl()),
    title: { default: siteTitle, template: `%s · ${siteTitle}` },
    description,
    // The share image chosen in Search settings wins; otherwise the branded default.
    openGraph: { siteName: siteTitle, type: 'website', images: [shareImage || '/brand/og-default.png'] },
    // A survivor's visit should not be advertised: no referrer leaks to other sites.
    referrer: 'no-referrer',
  }
}

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  const { header, footer, contact } = await getGlobals()
  return (
    <html lang="en" className={`${playfair.variable} ${inter.variable}`}>
      <body className="flex min-h-screen flex-col">
        <SkipLink />
        <QuickExit
          label={header.quickExitLabel || 'Leave this site'}
          url={header.quickExitUrl || 'https://www.bbc.com/weather'}
        />
        <SiteHeader header={header} />
        <main id="main" tabIndex={-1} className="flex-1 focus:outline-none">
          {children}
        </main>
        <SiteFooter footer={footer} contact={contact} />
      </body>
    </html>
  )
}
