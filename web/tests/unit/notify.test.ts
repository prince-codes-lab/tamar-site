import { expect, test } from 'vitest'
import { buildNotificationEmail } from '@/lib/notify'

test('notification links to the message in the portal', () => {
  const e = buildNotificationEmail({ formType: 'survivor', id: 42 }, 'https://x.org/admin')
  expect(e.subject).toBe('New message in the Dear Tamar portal')
  expect(e.text).toContain('https://x.org/admin/collections/submissions/42')
})

test('notification never contains submission content', () => {
  const sub = { formType: 'survivor', id: 7, name: 'SECRET-NAME', message: 'SECRET-MESSAGE', contactValue: 'SECRET-PHONE' } as any
  const e = buildNotificationEmail(sub, 'https://x.org/admin')
  expect(e.subject + e.text).not.toMatch(/SECRET/)
})

test('notification names the form type in words', () => {
  expect(buildNotificationEmail({ formType: 'partner', id: 1 }, 'u').text).toMatch(/partnership/i)
})
