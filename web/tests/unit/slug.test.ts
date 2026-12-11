import { expect, test } from 'vitest'
import { normaliseSlug, validateSlug, RESERVED_SLUGS } from '@/lib/slug'

test('normalises', () => expect(normaliseSlug('  Get Support Now! ')).toBe('get-support-now'))
test('strips accents', () => expect(normaliseSlug('Café Été')).toBe('cafe-ete'))
test('collapses hyphens and trims them', () => expect(normaliseSlug('--a  --  b--')).toBe('a-b'))
test.each(['admin', 'api', 'news'])('rejects reserved %s', (s) =>
  expect(validateSlug(s)).toMatch(/used by the system/))
test('accepts normal slug', () => expect(validateSlug('get-support')).toBe(true))
test('rejects empty', () => expect(validateSlug('')).not.toBe(true))
test('reserved list covers system routes', () =>
  expect(RESERVED_SLUGS).toEqual(expect.arrayContaining(['admin', 'api', 'news', '_next', 'media', 'sitemap.xml', 'robots.txt'])))
