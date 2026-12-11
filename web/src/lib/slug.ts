import type { FieldHook } from 'payload'

/** Page addresses the website itself uses. A page with one of these would hide a system route. */
export const RESERVED_SLUGS = [
  'admin',
  'api',
  'news',
  '_next',
  'next',
  'media',
  'sitemap.xml',
  'robots.txt',
  'icon.svg',
  'opengraph-image',
]

export function normaliseSlug(input: string): string {
  return (input ?? '')
    .normalize('NFKD')
    .replace(/[̀-ͯ]/g, '')
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/-+/g, '-')
    .replace(/^-|-$/g, '')
}

export function validateSlug(value: unknown): true | string {
  if (typeof value !== 'string' || !value) return 'Please give this page a web address (for example "get-support").'
  if (RESERVED_SLUGS.includes(value)) return 'That address is used by the system — please choose another.'
  return true
}

/** Field hook: fill from the title when empty, and always tidy into a web-safe address. */
export const formatSlugHook =
  (fallbackField = 'title'): FieldHook =>
  ({ value, data }) => {
    const source = typeof value === 'string' && value.trim() ? value : (data?.[fallbackField] as string | undefined)
    return source ? normaliseSlug(source) : value
  }
