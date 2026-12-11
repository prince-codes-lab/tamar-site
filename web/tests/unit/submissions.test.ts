import { expect, test } from 'vitest'
import { createRateLimiter, validateSubmission } from '@/lib/submissions'

test('survivor needs contact method + value + safety answer; name optional', () => {
  const r = validateSubmission('survivor', {
    contactMethod: 'phone',
    contactValue: '0803 000 0000',
    safeToLeaveMessage: 'no',
    message: '',
  })
  expect(r.ok).toBe(true)
})

test('missing contact method gives plain-words error', () => {
  const r = validateSubmission('survivor', { message: 'hi' }) as any
  expect(r.ok).toBe(false)
  expect(r.errors.contactMethod).toMatch(/how you'd like us to reach you/)
})

test('survivor must answer the safety question', () => {
  const r = validateSubmission('survivor', { contactMethod: 'email', contactValue: 'a@b.org' }) as any
  expect(r.errors.safeToLeaveMessage).toMatch(/safe for us to leave a message/)
})

test('email method needs a real email', () => {
  const r = validateSubmission('survivor', { contactMethod: 'email', contactValue: 'nope', safeToLeaveMessage: 'yes' }) as any
  expect(r.errors.contactValue).toMatch(/email address/)
})

test('phone method needs enough digits', () => {
  const r = validateSubmission('survivor', { contactMethod: 'whatsapp', contactValue: '123', safeToLeaveMessage: 'yes' }) as any
  expect(r.errors.contactValue).toMatch(/too short/)
})

test('partner needs organisation and message', () => {
  const r = validateSubmission('partner', { name: 'Ada', contactMethod: 'email', contactValue: 'a@b.org' }) as any
  expect(r.errors.organisation).toBeTruthy()
  expect(r.errors.message).toBeTruthy()
})

test('unknown form type is rejected', () => {
  const r = validateSubmission('hack' as any, {}) as any
  expect(r.ok).toBe(false)
})

test('values are trimmed and capped; unknown fields dropped', () => {
  const r = validateSubmission('general', {
    name: '  Ada  ',
    contactMethod: 'email',
    contactValue: ' a@b.org ',
    message: 'x'.repeat(6000),
    role: 'admin',
  }) as any
  expect(r.ok).toBe(true)
  expect(r.value.name).toBe('Ada')
  expect(r.value.contactValue).toBe('a@b.org')
  expect(r.value.message.length).toBe(5000)
  expect(r.value.role).toBeUndefined()
})

test('rate limiter allows 5 then blocks within 10 minutes', () => {
  let t = 0
  const hit = createRateLimiter(5, 600_000, () => t)
  for (let i = 0; i < 5; i++) expect(hit('ip')).toBe(true)
  expect(hit('ip')).toBe(false)
  expect(hit('other-ip')).toBe(true)
  t = 600_001
  expect(hit('ip')).toBe(true)
})
