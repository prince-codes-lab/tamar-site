export const FORM_TYPES = ['survivor', 'volunteer', 'partner', 'general'] as const
export type FormType = (typeof FORM_TYPES)[number]
export const CONTACT_METHODS = ['whatsapp', 'phone', 'email'] as const
export const SAFETY_ANSWERS = ['yes', 'no', 'sometimes'] as const

export type SubmissionInput = {
  formType: FormType
  name?: string
  contactMethod: (typeof CONTACT_METHODS)[number]
  contactValue: string
  safeToLeaveMessage?: (typeof SAFETY_ANSWERS)[number]
  safeTimes?: string
  organisation?: string
  message?: string
}

const LIMITS = { name: 100, contactValue: 200, safeTimes: 300, organisation: 200, message: 5000 }

const str = (v: unknown, max: number): string => (typeof v === 'string' ? v.trim().slice(0, max) : '')
const oneOf = <T extends readonly string[]>(v: unknown, list: T): T[number] | undefined =>
  typeof v === 'string' && (list as readonly string[]).includes(v) ? (v as T[number]) : undefined

const MSG = {
  name: 'Please tell us your name.',
  contactMethod: "Please tell us how you'd like us to reach you.",
  contactValue: 'Please add the number or email address we should use.',
  email: "That doesn't look like an email address — please check it.",
  shortNumber: 'That number looks too short — please check it.',
  safe: "Please let us know whether it's safe for us to leave a message.",
  organisation: "Please tell us your organisation's name.",
  message: 'Please write your message.',
  formType: 'Something went wrong with this form. Please reach us by phone or WhatsApp instead.',
}

/** Checks and tidies what someone sent. Only known fields survive; errors are in plain words. */
export function validateSubmission(
  type: FormType,
  data: unknown,
): { ok: true; value: SubmissionInput } | { ok: false; errors: Record<string, string> } {
  const d = (data && typeof data === 'object' ? data : {}) as Record<string, unknown>
  const errors: Record<string, string> = {}
  if (!FORM_TYPES.includes(type)) return { ok: false, errors: { formType: MSG.formType } }

  const value: SubmissionInput = {
    formType: type,
    name: str(d.name, LIMITS.name) || undefined,
    contactMethod: oneOf(d.contactMethod, CONTACT_METHODS) as SubmissionInput['contactMethod'],
    contactValue: str(d.contactValue, LIMITS.contactValue),
    safeToLeaveMessage: oneOf(d.safeToLeaveMessage, SAFETY_ANSWERS),
    safeTimes: str(d.safeTimes, LIMITS.safeTimes) || undefined,
    organisation: str(d.organisation, LIMITS.organisation) || undefined,
    message: str(d.message, LIMITS.message) || undefined,
  }

  if (!value.contactMethod) errors.contactMethod = MSG.contactMethod
  if (!value.contactValue) errors.contactValue = MSG.contactValue
  else if (value.contactMethod === 'email' && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.contactValue))
    errors.contactValue = MSG.email
  else if (value.contactMethod && value.contactMethod !== 'email' && value.contactValue.replace(/\D/g, '').length < 7)
    errors.contactValue = MSG.shortNumber

  if (type === 'survivor') {
    if (!value.safeToLeaveMessage) errors.safeToLeaveMessage = MSG.safe
  } else {
    delete value.safeToLeaveMessage
    delete value.safeTimes
    if (!value.name) errors.name = MSG.name
  }
  if (type === 'partner' && !value.organisation) errors.organisation = MSG.organisation
  if (type !== 'partner') delete value.organisation
  if ((type === 'partner' || type === 'general') && !value.message) errors.message = MSG.message

  return Object.keys(errors).length ? { ok: false, errors } : { ok: true, value }
}

/** In-memory sliding window: `limit` hits per key per `windowMs`. Returns false when over the limit. */
export function createRateLimiter(limit = 5, windowMs = 600_000, now: () => number = Date.now) {
  const hits = new Map<string, number[]>()
  return (key: string): boolean => {
    const t = now()
    const recent = (hits.get(key) ?? []).filter((x) => t - x < windowMs)
    if (recent.length >= limit) {
      hits.set(key, recent)
      return false
    }
    recent.push(t)
    hits.set(key, recent)
    if (hits.size > 10_000) hits.clear() // never grow without bound
    return true
  }
}
