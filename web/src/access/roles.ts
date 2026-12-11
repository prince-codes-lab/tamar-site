import type { Access, FieldAccess, PayloadRequest, Where } from 'payload'

export type Role = 'admin' | 'editor' | 'caseworker'

export const ROLE_OPTIONS: { label: string; value: Role }[] = [
  { label: 'Admin — everything, including staff accounts', value: 'admin' },
  { label: 'Editor — website content and settings', value: 'editor' },
  { label: 'Caseworker — messages only', value: 'caseworker' },
]

type WithReq = { req: Pick<PayloadRequest, 'user'> }

const roleOf = (args: WithReq): Role | undefined =>
  (args.req.user as { role?: Role } | null | undefined)?.role

export const isAdmin = (args: WithReq): boolean => roleOf(args) === 'admin'

/** Admin or editor: may change website content and settings. */
export const isStaff = (args: WithReq): boolean => {
  const r = roleOf(args)
  return r === 'admin' || r === 'editor'
}

/** Admin or caseworker: may read and update survivors' messages. Editors may not (privacy). */
export const canHandleSubmissions = (args: WithReq): boolean => {
  const r = roleOf(args)
  return r === 'admin' || r === 'caseworker'
}

export const isLoggedIn = (args: WithReq): boolean => Boolean(args.req.user)

/** Anonymous visitors only see published documents; staff see drafts too. */
export const publishedOrStaff = (args: WithReq): boolean | Where => {
  if (isStaff(args)) return true
  return { _status: { equals: 'published' } }
}

// Typed adapters for Payload config usage
export const adminOnly: Access = (args) => isAdmin(args)
export const staffOnly: Access = (args) => isStaff(args)
export const submissionHandlers: Access = (args) => canHandleSubmissions(args)
export const anyone: Access = () => true
export const readPublishedOrStaff: Access = (args) => publishedOrStaff(args)
export const adminFieldOnly: FieldAccess = (args) => isAdmin(args)
