import type {
  CollectionAfterChangeHook,
  CollectionAfterDeleteHook,
  GlobalAfterChangeHook,
} from 'payload'

/**
 * Refresh statically generated pages after editors publish.
 * Outside a Next.js request (tests, seed script) revalidatePath throws — we ignore that.
 */
async function safeRevalidate(path: string, type?: 'layout' | 'page'): Promise<void> {
  if (process.env.NODE_ENV === 'test') return
  try {
    const { revalidatePath } = await import('next/cache')
    revalidatePath(path, type)
  } catch {
    // not in a Next request context — nothing to revalidate
  }
}

const pagePath = (slug?: string | null) => (!slug || slug === 'home' ? '/' : `/${slug}`)

export const revalidatePage: CollectionAfterChangeHook = async ({ doc, previousDoc, context }) => {
  if (context?.disableRevalidate) return doc
  await safeRevalidate(pagePath(doc?.slug))
  if (previousDoc?.slug && previousDoc.slug !== doc?.slug) await safeRevalidate(pagePath(previousDoc.slug))
  await safeRevalidate('/sitemap.xml')
  return doc
}

export const revalidatePageDelete: CollectionAfterDeleteHook = async ({ doc }) => {
  await safeRevalidate(pagePath(doc?.slug))
  return doc
}

export const revalidatePost: CollectionAfterChangeHook = async ({ doc, context }) => {
  if (context?.disableRevalidate) return doc
  await safeRevalidate('/news')
  if (doc?.slug) await safeRevalidate(`/news/${doc.slug}`)
  await safeRevalidate('/sitemap.xml')
  return doc
}

/** Content used across many pages (pillars, FAQs, team, globals): refresh everything. */
export const revalidateAll: CollectionAfterChangeHook = async ({ doc, context }) => {
  if (context?.disableRevalidate) return doc
  await safeRevalidate('/', 'layout')
  return doc
}

export const revalidateGlobal: GlobalAfterChangeHook = async ({ doc, context }) => {
  if (context?.disableRevalidate) return doc
  await safeRevalidate('/', 'layout')
  return doc
}
