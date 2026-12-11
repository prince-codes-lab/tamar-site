import { expect, test } from '@playwright/test'
import 'dotenv/config'

test('admin dashboard shows plain-language shortcuts', async ({ page }) => {
  await page.goto('/admin/login')
  await page.fill('#field-email', process.env.SEED_ADMIN_EMAIL!)
  await page.fill('#field-password', process.env.SEED_ADMIN_PASSWORD!)
  await page.click('button[type="submit"]')
  await page.waitForURL(/\/admin$/)
  await expect(page.getByText(/What would you like to do today\?/)).toBeVisible()
  await expect(page.getByRole('link', { name: /Edit homepage/ })).toBeVisible()
  await expect(page.getByRole('link', { name: /New messages/ })).toBeVisible()
  await page.getByRole('link', { name: /Update contact details & hours/ }).click()
  await expect(page).toHaveURL(/\/admin\/globals\/contact-settings/)
})

test('help page is reachable inside the portal', async ({ page }) => {
  await page.goto('/admin/login')
  await page.fill('#field-email', process.env.SEED_ADMIN_EMAIL!)
  await page.fill('#field-password', process.env.SEED_ADMIN_PASSWORD!)
  await page.click('button[type="submit"]')
  await page.waitForURL(/\/admin$/)
  await page.goto('/admin/help')
  await expect(page.getByRole('heading', { name: 'How to use the Dear Tamar portal' })).toBeVisible()
})
