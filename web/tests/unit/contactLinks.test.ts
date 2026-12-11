import { expect, test } from 'vitest'
import { mailtoHref, telHref, whatsappHref } from '@/lib/contactLinks'

test('whatsapp strips formatting', () =>
  expect(whatsappHref('+234 (0) 803-000 0000')).toBe('https://wa.me/23408030000000'))
test('blank whatsapp hides option', () => {
  expect(whatsappHref('')).toBeNull()
  expect(whatsappHref(null)).toBeNull()
  expect(whatsappHref(undefined)).toBeNull()
})
test('too-short number hides option', () => expect(whatsappHref('12345')).toBeNull())
test('placeholder prefix is ignored', () =>
  expect(telHref('[PLACEHOLDER] +234 000 000 0000')).toBe('tel:+2340000000000'))
test('tel keeps plus only when given', () => expect(telHref('0803 000 0000')).toBe('tel:08030000000'))
test('blank phone hides option', () => expect(telHref('  ')).toBeNull())
test('bad email hides option', () => expect(mailtoHref('help at deartamar')).toBeNull())
test('good email', () => expect(mailtoHref(' help@deartamar.org ')).toBe('mailto:help@deartamar.org'))
test('placeholder email still works', () =>
  expect(mailtoHref('[PLACEHOLDER] hello@example.org')).toBe('mailto:hello@example.org'))
