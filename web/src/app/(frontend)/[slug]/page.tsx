import type { Metadata } from 'next'
import { draftMode } from 'next/headers'
import { notFound } from 'next/navigation'
import { getPageBySlug, getPayloadClient } from '@/lib/getPageData'
import { PageView } from '@/components/PageView'

type Props = { params: Promise<{ slug: string }> }

export async function generateStaticParams() {
  try {
    const payload = await getPayloadClient()
    const pages = await payload.find({
      collection: 'pages',
      where: { _status: { equals: 'published' }, slug: { not_equals: 'home' } },
      limit: 200,
      depth: 0,
      select: { slug: true },
    })
    return pages.docs.map((p) => ({ slug: p.slug as string }))
  } catch {
    return [] // DB not reachable at build: pages render on first request instead
  }
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const page = await getPageBySlug(slug)
  if (!page) return {}
  const image = page.meta?.image && typeof page.meta.image === 'object' ? page.meta.image : null
  return {
    title: page.meta?.title || page.title,
    ...(page.meta?.description ? { description: page.meta.description } : {}),
    ...(image?.url ? { openGraph: { images: [image.sizes?.og?.url || image.url] } } : {}),
  }
}

export default async function SlugPage({ params }: Props) {
  const { slug } = await params
  if (slug === 'home') notFound() // the home page lives at "/"
  const { isEnabled: draft } = await draftMode()
  const page = await getPageBySlug(slug, draft)
  if (!page) notFound()
  return <PageView page={page} />
}
