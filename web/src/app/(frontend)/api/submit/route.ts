import { getPayloadClient } from '@/lib/getPageData'
import { handleSubmit } from '@/lib/handleSubmit'
import { createRateLimiter } from '@/lib/submissions'

// One limiter per server instance: 5 messages per address per 10 minutes.
const limiter = createRateLimiter(5, 600_000)

export async function POST(req: Request): Promise<Response> {
  const payload = await getPayloadClient()
  const site = process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000'
  return handleSubmit(req, {
    payload,
    limiter,
    notifyTo: process.env.NOTIFY_EMAIL || undefined,
    adminUrl: `${site}/admin`,
  })
}
