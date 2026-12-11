import { expect, test } from '@playwright/test'
import { adminApi } from './helpers'

test('sitemap lists published pages and posts, never drafts', async ({ request }) => {
  const api = await adminApi()
  const draft = await api.post('/api/pages?draft=true', {
    data: { title: 'Hidden', slug: 'hidden', _status: 'draft', layout: [] },
  })
  expect(draft.ok()).toBe(true)
  const { doc } = await draft.json()
  try {
    const xml = await (await request.get('/sitemap.xml')).text()
    expect(xml).toContain('/get-support</loc>')
    expect(xml).toContain('/news/a-letter-to-every-tamar</loc>')
    expect(xml).not.toContain('/hidden</loc>')
    expect(xml).not.toContain('/home</loc>')
  } finally {
    await api.delete(`/api/pages/${doc.id}`)
    await api.dispose()
  }
})

test('robots keeps the admin and API out of search', async ({ request }) => {
  const txt = await (await request.get('/robots.txt')).text()
  expect(txt).toContain('Disallow: /admin')
  expect(txt).toContain('Disallow: /api')
  expect(txt).toContain('Sitemap:')
})

test('public pages load in one request (no client-hint retry), the portal keeps its hint', async ({ request }) => {
  const home = await request.get('/')
  expect(home.headers()['critical-ch']).toBeUndefined()
  expect(home.headers()['x-powered-by']).toBeUndefined()
  const admin = await request.get('/admin/login')
  expect(admin.headers()['accept-ch']).toContain('Sec-CH-Prefers-Color-Scheme')
})

test('every response carries privacy and safety headers', async ({ request }) => {
  for (const path of ['/', '/get-support', '/brand/og-default.png']) {
    const h = (await request.get(path)).headers()
    expect(h['referrer-policy'], path).toBe('no-referrer')
    expect(h['x-content-type-options'], path).toBe('nosniff')
    expect(h['x-frame-options'], path).toBe('SAMEORIGIN')
    expect(h['permissions-policy'], path).toContain('camera=()')
  }
})

test('home has a social image, a branded title and the icon', async ({ page }) => {
  await page.goto('/')
  await expect(page).toHaveTitle(/Dear Tamar$/)
  const og = await page.locator('meta[property="og:image"]').first().getAttribute('content')
  expect(og).toBeTruthy()
  expect((await page.request.get(og!)).status()).toBe(200)
  expect(await page.locator('link[rel="icon"]').first().getAttribute('href')).toMatch(/\/icon\.svg/)
})
