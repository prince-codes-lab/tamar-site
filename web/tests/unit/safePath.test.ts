import { expect, test } from 'vitest'
import { safePath } from '@/lib/safePath'

test.each([
  ['/about', '/about'],
  ['/news/a-story', '/news/a-story'],
  ['//evil.com', '/'],
  ['https://evil.com', '/'],
  ['/\\evil.com', '/'],
  [null, '/'],
  ['', '/'],
  ['about', '/'],
])('safePath(%s) → %s', (input, expected) => expect(safePath(input as any)).toBe(expected))
