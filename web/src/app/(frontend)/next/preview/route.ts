import { draftMode, headers } from 'next/headers'
import { redirect } from 'next/navigation'
import { getPayloadClient } from '@/lib/getPageData'
import { safePath } from '@/lib/safePath'

export async function GET(req: Request): Promise<Response> {
  const url = new URL(req.url)
  const path = safePath(url.searchParams.get('path'))
  const payload = await getPayloadClient()
  const { user } = await payload.auth({ headers: await headers() })
  if (!user) return new Response('Please log in to the portal to preview drafts.', { status: 403 })
  ;(await draftMode()).enable()
  redirect(path)
}
