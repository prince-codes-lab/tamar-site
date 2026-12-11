import { beforeAll, describe, expect, test } from 'vitest'
import type { Payload } from 'payload'
import { getTestPayload, resetDb } from './helpers'
import { seed } from '@/seed'

let payload: Payload

beforeAll(async () => {
  payload = await getTestPayload()
  await resetDb(['pages', 'posts', 'pillars', 'faqs', 'team', 'submissions', 'users'])
  await seed(payload)
  await seed(payload) // must be safe to run again
}, 300_000)

describe('seed', () => {
  test('creates exactly the planned content, with no duplicates on re-run', async () => {
    expect((await payload.count({ collection: 'pages' })).totalDocs).toBe(7)
    expect((await payload.count({ collection: 'pillars' })).totalDocs).toBe(4)
    expect((await payload.count({ collection: 'users' })).totalDocs).toBe(1)
    expect((await payload.count({ collection: 'faqs' })).totalDocs).toBeGreaterThanOrEqual(8)
    expect((await payload.count({ collection: 'posts' })).totalDocs).toBe(2)
  })

  test('the first account is an admin from the environment', async () => {
    const { docs } = await payload.find({ collection: 'users' })
    expect((docs[0] as any).email).toBe(process.env.SEED_ADMIN_EMAIL)
    expect((docs[0] as any).role).toBe('admin')
  })

  test('home opens with the survivor welcome banner', async () => {
    const { docs } = await payload.find({ collection: 'pages', where: { slug: { equals: 'home' } } })
    const home = docs[0] as any
    expect(home._status).toBe('published')
    expect(home.layout[0].blockType).toBe('hero')
    expect(home.layout[0].heading).toBe('You are not alone.')
    expect(home.layout[0].showContactOptions).toBe(true)
    expect(home.layout[0].confidentialityLine).toBe(
      'Whatever you share with us stays confidential. You decide what happens next.',
    )
  })

  test('get-support includes the survivor form, support FAQs and emergency notice', async () => {
    const { docs } = await payload.find({ collection: 'pages', where: { slug: { equals: 'get-support' } } })
    const types = (docs[0] as any).layout.map((b: any) => b.blockType)
    expect(types).toEqual(expect.arrayContaining(['form', 'faqList', 'emergencyNotice']))
    expect((docs[0] as any).layout.find((b: any) => b.blockType === 'form').formType).toBe('survivor')
  })

  test('contact details are clearly marked placeholders', async () => {
    const c = (await payload.findGlobal({ slug: 'contact-settings' })) as any
    expect(c.phone).toMatch(/^\[PLACEHOLDER\]/)
    expect(c.whatsapp).toMatch(/^\[PLACEHOLDER\]/)
    expect(c.email).toMatch(/^\[PLACEHOLDER\]/)
  })

  test('menu follows the planned order', async () => {
    const h = (await payload.findGlobal({ slug: 'header', depth: 1 })) as any
    expect(h.navItems.map((i: any) => i.label)).toEqual([
      'About',
      'How we help',
      'Get support',
      'Get involved',
      'News',
      'Contact',
    ])
  })

  test('one story carries a content note', async () => {
    const { docs } = await payload.find({ collection: 'posts', where: { contentNote: { exists: true } } })
    expect(docs.length).toBeGreaterThanOrEqual(1)
  })

  test('no seeded text uses the word "victim"', async () => {
    const all = await Promise.all(
      ['pages', 'posts', 'pillars', 'faqs'].map((c) => payload.find({ collection: c as any, limit: 100, depth: 0 })),
    )
    const globals = await Promise.all(
      ['contact-settings', 'header', 'footer', 'donation', 'seo'].map((g) => payload.findGlobal({ slug: g as any })),
    )
    expect(JSON.stringify([all, globals])).not.toMatch(/\bvictim/i)
  })
})
