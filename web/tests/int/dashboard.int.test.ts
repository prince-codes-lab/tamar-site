import { beforeAll, expect, test } from 'vitest'
import type { Payload } from 'payload'
import { createUser, getTestPayload, resetDb } from './helpers'
import { getDashboardData } from '@/admin/getDashboardData'

let payload: Payload

beforeAll(async () => {
  payload = await getTestPayload()
  await resetDb(['submissions', 'pages'])
  const base = { contactMethod: 'phone', contactValue: '0803 000 0000' }
  await payload.create({ collection: 'submissions', data: { ...base, formType: 'general', status: 'new', clientToken: 'dash-1aaaaa' } as any })
  await payload.create({ collection: 'submissions', data: { ...base, formType: 'survivor', status: 'new', clientToken: 'dash-2aaaaa' } as any })
  await payload.create({ collection: 'submissions', data: { ...base, formType: 'general', status: 'closed', clientToken: 'dash-3aaaaa' } as any })
  await payload.create({ collection: 'pages', data: { title: 'Home', slug: 'home', _status: 'published' } as any })
})

test('admin sees the count of new messages and the homepage id', async () => {
  const admin = await createUser('admin')
  const d = await getDashboardData(payload, admin)
  expect(d.newMessages).toBe(2)
  expect(d.homePageId).not.toBeNull()
})

test('caseworker sees the count of new messages', async () => {
  const cw = await createUser('caseworker')
  expect((await getDashboardData(payload, cw)).newMessages).toBe(2)
})

test('editor gets null (no access to messages)', async () => {
  const editor = await createUser('editor')
  expect((await getDashboardData(payload, editor)).newMessages).toBeNull()
})
