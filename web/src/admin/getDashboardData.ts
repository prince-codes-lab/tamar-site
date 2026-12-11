import type { Payload, TypedUser } from 'payload'

/** What the portal's home screen needs: new-message count (only for those allowed to see messages). */
export async function getDashboardData(
  payload: Payload,
  user: TypedUser | null | undefined,
): Promise<{ newMessages: number | null; homePageId: string | number | null }> {
  const role = (user as { role?: string } | null | undefined)?.role
  const canSeeMessages = role === 'admin' || role === 'caseworker'

  const [messages, home] = await Promise.all([
    canSeeMessages
      ? payload.count({ collection: 'submissions', where: { status: { equals: 'new' } }, overrideAccess: true })
      : Promise.resolve(null),
    payload.find({
      collection: 'pages',
      where: { slug: { equals: 'home' } },
      limit: 1,
      depth: 0,
      draft: true,
      overrideAccess: true,
      select: { slug: true },
    }),
  ])

  return {
    newMessages: messages ? messages.totalDocs : null,
    homePageId: home.docs[0]?.id ?? null,
  }
}
