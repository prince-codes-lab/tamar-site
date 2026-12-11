import type { Payload } from 'payload'
import { FORM_TYPES, type FormType, validateSubmission } from './submissions'
import { buildNotificationEmail } from './notify'

export type SubmitDeps = {
  payload: Payload
  limiter: (key: string) => boolean
  notifyTo?: string
  adminUrl: string
}

const json = (status: number, body: unknown) =>
  new Response(JSON.stringify(body), { status, headers: { 'content-type': 'application/json' } })

const RATE_LIMITED =
  "You've sent a few messages in a short time. Please wait a little and try again, or reach us by phone or WhatsApp."

/** Handles POST /api/submit. Kept free of Next.js so it can be tested directly. */
export async function handleSubmit(req: Request, deps: SubmitDeps): Promise<Response> {
  let body: Record<string, unknown>
  try {
    body = (await req.json()) as Record<string, unknown>
    if (!body || typeof body !== 'object') throw new Error('not an object')
  } catch {
    return json(400, { error: 'Something went wrong sending your message. Please try again.' })
  }

  // Honeypot: real people never fill the hidden "website" box. Pretend success, store nothing.
  if (typeof body.website === 'string' && body.website.trim() !== '') return json(200, { ok: true })

  const ip = (req.headers.get('x-forwarded-for') ?? '').split(',')[0].trim() || 'local'
  if (!deps.limiter(ip)) return json(429, { error: RATE_LIMITED })

  const formType = body.formType as FormType
  if (!FORM_TYPES.includes(formType)) return json(400, { errors: { formType: 'Unknown form.' } })

  const result = validateSubmission(formType, body)
  if (!result.ok) return json(400, { errors: result.errors })

  const clientToken =
    typeof body.clientToken === 'string' && /^[\w-]{8,64}$/.test(body.clientToken) ? body.clientToken : undefined

  // A double-tap or retry sends the same token: only ever store one message.
  if (clientToken) {
    const existing = await deps.payload.count({
      collection: 'submissions',
      where: { clientToken: { equals: clientToken } },
      overrideAccess: true,
    })
    if (existing.totalDocs > 0) return json(200, { ok: true })
  }

  let doc: { id: string | number }
  try {
    doc = await deps.payload.create({
      collection: 'submissions',
      data: { ...result.value, clientToken, status: 'new' } as any,
      overrideAccess: true,
    })
  } catch (err) {
    // A simultaneous duplicate lost the race on the unique token — the message is already stored.
    if (clientToken) {
      const again = await deps.payload.count({
        collection: 'submissions',
        where: { clientToken: { equals: clientToken } },
        overrideAccess: true,
      })
      if (again.totalDocs > 0) return json(200, { ok: true })
    }
    deps.payload.logger.error({ err }, 'submission failed')
    return json(500, { error: 'Something went wrong sending your message. Please try again, or reach us by phone or WhatsApp.' })
  }

  if (deps.notifyTo) {
    try {
      const email = buildNotificationEmail({ formType, id: doc.id }, deps.adminUrl)
      await deps.payload.sendEmail({ to: deps.notifyTo, subject: email.subject, text: email.text })
    } catch (err) {
      // The message is safely stored; a failed email must not make the person think it was lost.
      deps.payload.logger.error({ err }, 'notification email failed')
    }
  }

  return json(201, { ok: true })
}
