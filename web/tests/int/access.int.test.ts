import { beforeAll, describe, expect, test } from 'vitest'
import type { Payload } from 'payload'
import { createUser, getTestPayload, resetDb } from './helpers'

let payload: Payload

beforeAll(async () => {
  payload = await getTestPayload()
  await resetDb(['users'])
})

describe('first account', () => {
  test('the very first account is always an admin (so someone can manage staff)', async () => {
    const first = await payload.create({
      collection: 'users',
      // Payload's "create first user" screen creates with access overridden and no role chosen.
      data: { email: `first-${Date.now()}@test.local`, password: 'pw123456!' } as any,
    })
    expect((first as any).role).toBe('admin')
  })
})

describe('roles', () => {
  test('users have a role, defaulting to editor', async () => {
    const u = await payload.create({
      collection: 'users',
      data: { email: `default-${Date.now()}@test.local`, password: 'pw123456!' } as any,
    })
    expect((u as any).role).toBe('editor')
  })

  test('editor cannot create users', async () => {
    const editor = await createUser('editor')
    await expect(
      payload.create({
        collection: 'users',
        data: { email: `x-${Date.now()}@x.org`, password: 'pw123456!', role: 'editor' } as any,
        user: editor,
        overrideAccess: false,
      }),
    ).rejects.toThrow()
  })

  test('admin can create users', async () => {
    const admin = await createUser('admin')
    const u = await payload.create({
      collection: 'users',
      data: { email: `y-${Date.now()}@x.org`, password: 'pw123456!', role: 'caseworker' } as any,
      user: admin,
      overrideAccess: false,
    })
    expect((u as any).role).toBe('caseworker')
  })

  test('only admin may change a role (editor cannot promote self)', async () => {
    const editor = await createUser('editor')
    // Field-level access silently drops the field; the role must remain unchanged.
    await payload
      .update({
        collection: 'users',
        id: editor.id,
        data: { role: 'admin' } as any,
        user: editor,
        overrideAccess: false,
      })
      .catch(() => null)
    const after = await payload.findByID({ collection: 'users', id: editor.id })
    expect((after as any).role).toBe('editor')
  })

  test('editor can update own name but not another user', async () => {
    const editor = await createUser('editor')
    const other = await createUser('caseworker')
    const self = await payload.update({
      collection: 'users',
      id: editor.id,
      data: { name: 'Renamed' } as any,
      user: editor,
      overrideAccess: false,
    })
    expect((self as any).name).toBe('Renamed')
    await expect(
      payload.update({
        collection: 'users',
        id: other.id,
        data: { name: 'Hacked' } as any,
        user: editor,
        overrideAccess: false,
      }),
    ).rejects.toThrow()
  })

  test('anonymous cannot list users', async () => {
    await expect(payload.find({ collection: 'users', overrideAccess: false })).rejects.toThrow()
  })

  test('caseworker cannot update pages', async () => {
    const cw = await createUser('caseworker')
    const page = await payload.create({
      collection: 'pages',
      data: { title: 'T', slug: `t-${Date.now()}`, _status: 'published' } as any,
    })
    await expect(
      payload.update({ collection: 'pages', id: page.id, data: { title: 'X' } as any, user: cw, overrideAccess: false }),
    ).rejects.toThrow()
  })
})
