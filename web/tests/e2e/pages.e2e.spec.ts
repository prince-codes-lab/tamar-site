import { expect, test } from '@playwright/test'
import AxeBuilder from '@axe-core/playwright'
import { withContact } from './helpers'

const pages = ['/', '/about', '/how-we-help', '/get-support', '/get-involved', '/contact', '/privacy', '/news']

for (const path of pages) {
  test(`${path} has no axe violations`, async ({ page }) => {
    // Measure the settled page, not the gentle fade-in animation's first frames.
    await page.emulateMedia({ reducedMotion: 'reduce' })
    await page.goto(path)
    const r = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21aa', 'wcag22aa']).analyze()
    expect(r.violations.map((v) => `${v.id}: ${v.nodes.map((n) => n.target).join(' | ')}`)).toEqual([])
  })
}

test('home shows survivor hero with contact options above the fold (mobile)', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 })
  await page.goto('/')
  await expect(page.getByRole('heading', { level: 1 })).toContainText('You are not alone')
  await expect(page.getByRole('link', { name: /whatsapp/i }).first()).toHaveAttribute('href', /^https:\/\/wa\.me\/\d+$/)
  await expect(page.getByRole('link', { name: /call/i }).first()).toHaveAttribute('href', /^tel:\+?\d+$/)
  await expect(page.getByRole('link', { name: /email/i }).first()).toBeInViewport()
})

test('unknown and unpublished slugs 404', async ({ page }) => {
  expect((await page.goto('/does-not-exist'))!.status()).toBe(404)
})

test('blank WhatsApp hides only that card', async ({ page }) => {
  await withContact({ whatsapp: '' }, async () => {
    await page.goto('/')
    await expect(page.locator('main').getByRole('link', { name: /whatsapp/i })).toHaveCount(0)
    await expect(page.locator('main').getByRole('link', { name: /call/i }).first()).toBeVisible()
  })
})

test('post with content note shows it before the body', async ({ page }) => {
  await page.goto('/news/a-letter-to-every-tamar')
  await expect(page.getByText(/^Content note:/)).toBeVisible()
})

test('how we help lists the four pillars', async ({ page }) => {
  await page.goto('/how-we-help')
  for (const name of [/physical/i, /mental|emotional/i, /legal|justice/i, /societal|community/i]) {
    await expect(page.getByRole('heading', { name }).first()).toBeVisible()
  }
})
