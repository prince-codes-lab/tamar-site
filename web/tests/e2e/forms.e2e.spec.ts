import { expect, test } from '@playwright/test'

async function fillSurvivorForm(page: import('@playwright/test').Page) {
  await page.goto('/get-support')
  await page.getByRole('radio', { name: 'Phone call' }).check()
  await page.getByLabel('Your number').fill('0803 000 0000')
  await page.getByRole('radio', { name: 'No' }).check()
  await page.getByLabel(/Anything you'd like to share/).fill('A message typed with care')
}

test('double-clicking Send stores exactly one message and confirms', async ({ page }) => {
  await fillSurvivorForm(page)
  const posts: number[] = []
  page.on('response', (r) => {
    if (r.url().endsWith('/api/submit')) posts.push(r.status())
  })
  await page.getByRole('button', { name: 'Send' }).dblclick()
  await expect(page.getByRole('status')).toContainText('Your message is safe with us')
  expect(posts.filter((s) => s === 201)).toHaveLength(1)
})

test('if sending fails, the typed message stays and an error shows', async ({ page }) => {
  await fillSurvivorForm(page)
  await page.route('**/api/submit', (r) => r.fulfill({ status: 500, body: '{}', contentType: 'application/json' }))
  await page.getByRole('button', { name: 'Send' }).click()
  await expect(page.getByText(/didn't send/)).toBeVisible()
  await expect(page.getByLabel(/Anything you'd like to share/)).toHaveValue('A message typed with care')
})

test('missing answers show plain-words errors', async ({ page }) => {
  await page.goto('/get-support')
  await page.getByRole('button', { name: 'Send' }).click()
  await expect(page.getByText("Please tell us how you'd like us to reach you.")).toBeVisible()
})
