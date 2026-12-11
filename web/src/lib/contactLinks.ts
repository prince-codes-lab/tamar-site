/**
 * Turn whatever an editor typed into a safe contact link, or null to hide that option.
 * A value starting with "[PLACEHOLDER]" still works, so the site is usable before real details arrive.
 */
const PLACEHOLDER = /^\s*\[PLACEHOLDER\]\s*/i

const clean = (raw?: string | null): string => (raw ?? '').replace(PLACEHOLDER, '').trim()

const MIN_DIGITS = 7

export function whatsappHref(raw?: string | null): string | null {
  const digits = clean(raw).replace(/\D/g, '')
  return digits.length >= MIN_DIGITS ? `https://wa.me/${digits}` : null
}

export function telHref(raw?: string | null): string | null {
  const value = clean(raw)
  const digits = value.replace(/\D/g, '')
  if (digits.length < MIN_DIGITS) return null
  return `tel:${value.startsWith('+') ? '+' : ''}${digits}`
}

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

export function mailtoHref(raw?: string | null): string | null {
  const value = clean(raw)
  return EMAIL.test(value) ? `mailto:${value}` : null
}

/** For display: drop the placeholder marker but keep what the editor typed. */
export const displayValue = (raw?: string | null): string => clean(raw)
