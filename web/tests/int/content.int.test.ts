import { beforeAll, describe, expect, test } from 'vitest'
import type { Payload } from 'payload'
import { getTestPayload, resetDb } from './helpers'
import { minimalBlock, lexical } from './blockFixtures'
import { allBlocks } from '@/blocks'
import { backgroundField } from '@/blocks/backgroundField'

let payload: Payload

beforeAll(async () => {
  payload = await getTestPayload()
  await resetDb(['pages', 'pillars', 'faqs', 'team', 'posts'])
})

describe('pages', () => {
  test('there are exactly the 15 planned block types', () => {
    expect(allBlocks.map((b) => b.slug).sort()).toEqual(
      [
        'hero', 'contactOptions', 'steps', 'pillarsGrid', 'richText', 'imageText', 'quote', 'values',
        'ctaBand', 'faqList', 'teamGrid', 'donateDetails', 'form', 'divider', 'emergencyNotice',
      ].sort(),
    )
  })

  test('page accepts every block type', async () => {
    const layout = allBlocks.map((b) => minimalBlock(b.slug))
    const p = (await payload.create({
      collection: 'pages',
      data: { title: 'All', slug: 'all', layout, _status: 'published' } as any,
    })) as any
    expect(p.layout).toHaveLength(15)
  })

  test('slug is generated from the title when empty', async () => {
    const p = (await payload.create({
      collection: 'pages',
      data: { title: 'How We Help', _status: 'published' } as any,
    })) as any
    expect(p.slug).toBe('how-we-help')
  })

  test('draft edits do not leak to anonymous readers', async () => {
    const p = await payload.create({
      collection: 'pages',
      data: { title: 'Live', slug: 'live', _status: 'published' } as any,
    })
    await payload.update({ collection: 'pages', id: p.id, data: { title: 'Draft title' } as any, draft: true })
    const anon = await payload.find({ collection: 'pages', where: { slug: { equals: 'live' } }, overrideAccess: false })
    expect((anon.docs[0] as any).title).toBe('Live')
  })

  test('unpublished page invisible to anonymous', async () => {
    await payload.create({
      collection: 'pages',
      data: { title: 'Hidden', slug: 'hidden', _status: 'draft' } as any,
      draft: true,
    })
    const anon = await payload.find({ collection: 'pages', where: { slug: { equals: 'hidden' } }, overrideAccess: false })
    expect(anon.docs).toHaveLength(0)
  })

  test('reserved slug rejected', async () => {
    // Payload puts the field's plain-words message (what editors see beside the field) in error.data.
    const err = await payload
      .create({ collection: 'pages', data: { title: 'A', slug: 'Admin', _status: 'published' } as any })
      .then(() => null)
      .catch((e) => e)
    expect(err).toBeTruthy()
    expect(JSON.stringify(err.data ?? err.message)).toMatch(/used by the system/)
  })

  test('background choices are exactly white|lilac|navy', () => {
    expect((backgroundField() as any).options.map((o: any) => o.value)).toEqual(['white', 'lilac', 'navy'])
  })
})

describe('content collections', () => {
  test('pillar, faq, team member and post can be created', async () => {
    const pillar = (await payload.create({
      collection: 'pillars',
      data: { name: 'Legal & justice advocacy', icon: 'scales', summary: 'We walk with you.', order: 3 } as any,
    })) as any
    expect(pillar.icon).toBe('scales')
    const faq = (await payload.create({
      collection: 'faqs',
      data: { question: 'Is this only for women?', answer: lexical('No.'), category: 'support' } as any,
    })) as any
    expect(faq.category).toBe('support')
    const member = (await payload.create({ collection: 'team', data: { name: 'Ada', role: 'Counsellor' } as any })) as any
    expect(member.name).toBe('Ada')
    const post = (await payload.create({
      collection: 'posts',
      data: { title: 'A Story', contentNote: 'mentions of abuse', body: lexical('…'), _status: 'published' } as any,
    })) as any
    expect(post.slug).toBe('a-story')
    expect(post.contentNote).toBe('mentions of abuse')
  })

  test('anonymous cannot see draft posts', async () => {
    await payload.create({ collection: 'posts', data: { title: 'Secret draft', _status: 'draft' } as any, draft: true })
    const anon = await payload.find({ collection: 'posts', where: { title: { equals: 'Secret draft' } }, overrideAccess: false })
    expect(anon.docs).toHaveLength(0)
  })
})
