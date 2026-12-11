import type { Metadata } from 'next'
import { draftMode } from 'next/headers'
import { notFound } from 'next/navigation'
import { getPageBySlug, getPayloadClient } from '@/lib/getPageData'
import { PageView } from '@/components/PageView'

export async function generateMetadata(): Promise<Metadata> {
  const page = await getPageBySlug('home')
  // The layout's "%s · Dear Tamar" template only reaches child routes, so home composes its own.
  const seo = (await (await getPayloadClient()).findGlobal({ slug: 'seo', depth: 0 })) as { siteTitle?: string }
  const siteTitle = seo?.siteTitle || 'Dear Tamar'
  return {
    ...(page?.meta?.title ? { title: { absolute: `${page.meta.title} · ${siteTitle}` } } : {}),
    ...(page?.meta?.description ? { description: page.meta.description } : {}),
  }
}

export default async function HomePage() {
  const { isEnabled: draft } = await draftMode()
  const page = await getPageBySlug('home', draft)
  if (!page) notFound()
  return <PageView page={page} />
}
