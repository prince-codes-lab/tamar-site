import 'server-only'
import { cache } from 'react'
import { getPayload } from 'payload'
import config from '@payload-config'
import type { Footer, Header, ContactSetting, Page, Post } from '@/payload-types'

export const getPayloadClient = cache(async () => getPayload({ config }))

export const getGlobals = cache(async () => {
  const payload = await getPayloadClient()
  const [header, footer, contact] = await Promise.all([
    payload.findGlobal({ slug: 'header', depth: 1 }) as Promise<Header>,
    payload.findGlobal({ slug: 'footer', depth: 1 }) as Promise<Footer>,
    payload.findGlobal({ slug: 'contact-settings' }) as Promise<ContactSetting>,
  ])
  return { header, footer, contact }
})

/** A published page by slug (or the latest draft when `draft` is true, for live preview). */
export const getPageBySlug = cache(async (slug: string, draft = false): Promise<Page | null> => {
  const payload = await getPayloadClient()
  const res = await payload.find({
    collection: 'pages',
    where: { slug: { equals: slug } },
    depth: 2,
    limit: 1,
    draft,
    overrideAccess: draft,
  })
  return (res.docs[0] as Page) ?? null
})

export const getPostBySlug = cache(async (slug: string, draft = false): Promise<Post | null> => {
  const payload = await getPayloadClient()
  const res = await payload.find({
    collection: 'posts',
    where: { slug: { equals: slug } },
    depth: 1,
    limit: 1,
    draft,
    overrideAccess: draft,
  })
  return (res.docs[0] as Post) ?? null
})

type LinkLike = {
  label?: string | null
  type?: 'page' | 'url' | null
  page?: number | string | { slug?: string | null } | null
  url?: string | null
}

/** Turns an editor's link (page or URL) into an href. Returns null when incomplete. */
export function resolveLink(link: LinkLike): string | null {
  if (link.type === 'url') return link.url?.trim() || null
  const page = link.page
  if (page && typeof page === 'object' && page.slug) return page.slug === 'home' ? '/' : `/${page.slug}`
  return null
}
