import { getPayload, type Payload } from 'payload'
import config from '@payload-config'

export type Role = 'admin' | 'editor' | 'caseworker'

let cached: Payload | null = null

export async function getTestPayload(): Promise<Payload> {
  if (!cached) cached = await getPayload({ config })
  return cached
}

let counter = 0
export async function createUser(role: Role) {
  const payload = await getTestPayload()
  counter += 1
  return payload.create({
    collection: 'users',
    data: {
      email: `${role}-${Date.now()}-${counter}@test.local`,
      password: 'pw123456!',
      name: `Test ${role}`,
      role,
    } as any,
  })
}

/** Deletes every document in the given collections (bypasses access control). */
export async function resetDb(collections: string[]): Promise<void> {
  const payload = await getTestPayload()
  for (const collection of collections) {
    await payload.delete({ collection: collection as any, where: { id: { exists: true } }, overrideAccess: true })
  }
}
