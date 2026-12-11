import { request } from '@playwright/test'
import 'dotenv/config'

const BASE = 'http://localhost:3000'

/** Logs in as the seeded admin through the REST API and returns an authorised request context. */
export async function adminApi() {
  const ctx = await request.newContext({ baseURL: BASE })
  const res = await ctx.post('/api/users/login', {
    data: { email: process.env.SEED_ADMIN_EMAIL, password: process.env.SEED_ADMIN_PASSWORD },
  })
  if (!res.ok()) throw new Error(`admin login failed: ${res.status()}`)
  const { token } = await res.json()
  return request.newContext({ baseURL: BASE, extraHTTPHeaders: { Authorization: `JWT ${token}` } })
}

/** Temporarily change contact settings, run fn, then restore them. */
export async function withContact(patch: Record<string, unknown>, fn: () => Promise<void>) {
  const api = await adminApi()
  const before = await (await api.get('/api/globals/contact-settings')).json()
  await api.post('/api/globals/contact-settings', { data: patch })
  try {
    await fn()
  } finally {
    await api.post('/api/globals/contact-settings', {
      data: { whatsapp: before.whatsapp, phone: before.phone, email: before.email },
    })
    await api.dispose()
  }
}
