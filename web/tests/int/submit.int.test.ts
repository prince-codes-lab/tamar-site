import { beforeAll, beforeEach, describe, expect, test, vi } from 'vitest'
import type { Payload } from 'payload'
import { createUser, getTestPayload, resetDb } from './helpers'
import { handleSubmit } from '@/lib/handleSubmit'
import { createRateLimiter } from '@/lib/submissions'

let payload: Payload

const survivor = (extra: Record<string, unknown> = {}) => ({
  formType: 'survivor',
  clientToken: crypto.randomUUID(),
  website: '',
  contactMethod: 'phone',
  contactValue: '0803 000 0000',
  safeToLeaveMessage: 'no',
  message: 'SECRET-MESSAGE',
  ...extra,
})

const post = (body: unknown, ip = '1.1.1.1') =>
  new Request('http://localhost:3000/api/submit', {
    method: 'POST',
    headers: { 'content-type': 'application/json', 'x-forwarded-for': ip },
    body: JSON.stringify(body),
  })

const deps = () => ({
  payload,
  limiter: createRateLimiter(5, 600_000),
  notifyTo: 'team@example.org',
  adminUrl: 'http://localhost:3000/admin',
})

beforeAll(async () => {
  payload = await getTestPayload()
})
beforeEach(async () => {
  await resetDb(['submissions'])
})

describe('POST /api/submit', () => {
  test('valid survivor message → 201 and stored with status new', async () => {
    const res = await handleSubmit(post(survivor()), deps())
    expect(res.status).toBe(201)
    const { docs } = await payload.find({ collection: 'submissions' })
    expect(docs).toHaveLength(1)
    expect((docs[0] as any).status).toBe('new')
  })

  test('duplicate clientToken creates only one submission', async () => {
    const body = survivor()
    const d = deps()
    const [a, b] = await Promise.all([handleSubmit(post(body), d), handleSubmit(post(body), d)])
    expect([a.status, b.status].sort()).toEqual([200, 201])
    expect((await payload.count({ collection: 'submissions' })).totalDocs).toBe(1)
  })

  test('honeypot stores nothing but looks successful', async () => {
    const res = await handleSubmit(post(survivor({ website: 'http://spam' })), deps())
    expect(res.status).toBe(200)
    expect((await payload.count({ collection: 'submissions' })).totalDocs).toBe(0)
  })

  test('invalid → 400 with plain-words errors', async () => {
    const res = await handleSubmit(post(survivor({ contactMethod: '' })), deps())
    expect(res.status).toBe(400)
    const json = await res.json()
    expect(json.errors.contactMethod).toMatch(/reach you/)
  })

  test('sixth message from one address in 10 minutes → 429', async () => {
    const d = deps()
    for (let i = 0; i < 5; i++) expect((await handleSubmit(post(survivor(), '9.9.9.9'), d)).status).toBe(201)
    const res = await handleSubmit(post(survivor(), '9.9.9.9'), d)
    expect(res.status).toBe(429)
    expect((await res.json()).error).toMatch(/wait a little/)
  })

  test('malformed JSON → 400', async () => {
    const req = new Request('http://localhost:3000/api/submit', { method: 'POST', body: '{nope' })
    expect((await handleSubmit(req, deps())).status).toBe(400)
  })

  test('email is sent with no message content', async () => {
    const spy = vi.spyOn(payload, 'sendEmail').mockResolvedValue(undefined as any)
    await handleSubmit(post(survivor()), deps())
    expect(spy).toHaveBeenCalledTimes(1)
    const args = JSON.stringify(spy.mock.calls[0][0])
    expect(args).toContain('team@example.org')
    expect(args).not.toMatch(/SECRET-MESSAGE|0803/)
    spy.mockRestore()
  })
})

describe('who can see messages', () => {
  test('editor cannot read submissions; caseworker and admin can', async () => {
    await handleSubmit(post(survivor()), deps())
    const editor = await createUser('editor')
    const cw = await createUser('caseworker')
    const admin = await createUser('admin')
    await expect(payload.find({ collection: 'submissions', user: editor, overrideAccess: false })).rejects.toThrow()
    expect((await payload.find({ collection: 'submissions', user: cw, overrideAccess: false })).docs).toHaveLength(1)
    expect((await payload.find({ collection: 'submissions', user: admin, overrideAccess: false })).docs).toHaveLength(1)
  })

  test('anonymous cannot create submissions through the REST API rules', async () => {
    await expect(
      payload.create({ collection: 'submissions', data: { formType: 'general', message: 'x' } as any, overrideAccess: false }),
    ).rejects.toThrow()
  })

  test('caseworker can mark a message in progress but not delete it', async () => {
    await handleSubmit(post(survivor()), deps())
    const [doc] = (await payload.find({ collection: 'submissions' })).docs
    const cw = await createUser('caseworker')
    const updated = await payload.update({
      collection: 'submissions',
      id: doc.id,
      data: { status: 'in-progress' } as any,
      user: cw,
      overrideAccess: false,
    })
    expect((updated as any).status).toBe('in-progress')
    await expect(payload.delete({ collection: 'submissions', id: doc.id, user: cw, overrideAccess: false })).rejects.toThrow()
  })
})
