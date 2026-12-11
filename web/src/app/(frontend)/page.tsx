import type { Metadata } from 'next'
import { draftMode } from 'next/headers'
import { notFound } from 'next/navigation'
import { getPageBySlug } from '@/lib/getPageData'
import { PageView } from '@/components/PageView'

export async function generateMetadata(): Promise<Metadata> {
  const page = await getPageBySlug('home')
  return {
    ...(page?.meta?.title ? { title: { absolute: page.meta.title } } : {}),
    ...(page?.meta?.description ? { description: page.meta.description } : {}),
  }
}

export default async function HomePage() {
  const { isEnabled: draft } = await draftMode()
  const page = await getPageBySlug('home', draft)
  if (!page) notFound()
  return <PageView page={page} />
}
