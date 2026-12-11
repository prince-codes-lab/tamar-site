import { expect, test } from '@playwright/test'

const EXIT = /bbc\.com\/weather/

test.beforeEach(async ({ page }) => {
  await page.route('https://www.bbc.com/**', (r) => r.fulfill({ body: 'weather', contentType: 'text/html' }))
})

test('quick exit replaces history', async ({ page }) => {
  await page.goto('/about')
  await page.goto('/')
  await page.getByRole('link', { name: 'Leave this site' }).click()
  await expect(page).toHaveURL(EXIT)
  await page.goBack()
  await expect(page).toHaveURL(/\/about$/) // home was replaced, not pushed
})

test('quick exit works without JavaScript', async ({ browser }) => {
  const ctx = await browser.newContext({ javaScriptEnabled: false })
  const page = await ctx.newPage()
  await page.goto('/')
  await expect(page.getByRole('link', { name: 'Leave this site' })).toHaveAttribute(
    'href',
    'https://www.bbc.com/weather',
  )
  await ctx.close()
})

test('Esc twice leaves', async ({ page }) => {
  await page.goto('/')
  await page.locator('body').click({ position: { x: 5, y: 300 } })
  await page.keyboard.press('Escape')
  await page.keyboard.press('Escape')
  await expect(page).toHaveURL(EXIT)
})

test('skip link jumps to main content', async ({ page }) => {
  await page.goto('/')
  await page.keyboard.press('Tab')
  const skip = page.getByRole('link', { name: 'Skip to main content' })
  await expect(skip).toBeFocused()
  await expect(page.locator('main#main')).toHaveCount(1)
})

test('no third-party requests (privacy)', async ({ page }) => {
  const external: string[] = []
  page.on('request', (r) => {
    const u = new URL(r.url())
    if (!['localhost', '127.0.0.1'].includes(u.hostname) && !u.hostname.endsWith('bbc.com')) external.push(r.url())
  })
  await page.goto('/')
  await page.waitForLoadState('networkidle')
  expect(external).toEqual([])
})

test('mobile menu toggles with aria-expanded', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 })
  await page.goto('/')
  const btn = page.getByRole('button', { name: /menu/i })
  await expect(btn).toHaveAttribute('aria-expanded', 'false')
  await btn.click()
  await expect(btn).toHaveAttribute('aria-expanded', 'true')
})
