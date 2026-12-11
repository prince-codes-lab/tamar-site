import type { MetadataRoute } from 'next'
import { getPayloadClient } from '@/lib/getPageData'
import { siteUrl } from '@/lib/siteUrl'

// Rebuilt at most hourly; only published pages and posts are ever listed.
export const revalidate = 3600

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const base = siteUrl()
  const payload = await getPayloadClient()
  const published = { _status: { equals: 'published' } } as const
  const [pages, posts] = await Promise.all([
    payload.find({ collection: 'pages', where: published, limit: 500, depth: 0, select: { slug: true, updatedAt: true } }),
    payload.find({ collection: 'posts', where: published, limit: 1000, depth: 0, select: { slug: true, updatedAt: true } }),
  ])
  return [
    ...pages.docs.map((p) => ({
      url: p.slug === 'home' ? `${base}/` : `${base}/${p.slug}`,
      lastModified: p.updatedAt,
    })),
    { url: `${base}/news` },
    ...posts.docs.map((p) => ({ url: `${base}/news/${p.slug}`, lastModified: p.updatedAt })),
  ]
}