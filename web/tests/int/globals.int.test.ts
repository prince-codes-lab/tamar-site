import { beforeAll, describe, expect, test } from 'vitest'
import type { Payload } from 'payload'
import { createUser, getTestPayload } from './helpers'

let payload: Payload

beforeAll(async () => {
  payload = await getTestPayload()
})

describe('site-wide settings', () => {
  test('header quick-exit defaults', async () => {
    const header = (await payload.findGlobal({ slug: 'header' as any })) as any
    expect(header.quickExitUrl).toBe('https://www.bbc.com/weather')
    expect(header.quickExitLabel).toBe('Leave this site')
  })

  test('footer motto default', async () => {
    const footer = (await payload.findGlobal({ slug: 'footer' as any })) as any
    expect(footer.motto).toBe('the story continues…')
  })

  test('anonymous cannot update contact settings', async () => {
    await expect(
      payload.updateGlobal({ slug: 'contact-settings' as any, data: { phone: 'x' } as any, overrideAccess: false }),
    ).rejects.toThrow()
  })

  test('editor can update contact settings; anyone can read them', async () => {
    const editor = await createUser('editor')
    await payload.updateGlobal({
      slug: 'contact-settings' as any,
      data: { phone: '0803 000 0000' } as any,
      user: editor,
      overrideAccess: false,
    })
    const read = (await payload.findGlobal({ slug: 'contact-settings' as any, overrideAccess: false })) as any
    expect(read.phone).toBe('0803 000 0000')
  })

  test('caseworker cannot update site settings', async () => {
    const cw = await createUser('caseworker')
    await expect(
      payload.updateGlobal({ slug: 'donation' as any, data: {} as any, user: cw, overrideAccess: false }),
    ).rejects.toThrow()
  })

  test('seo global exists', async () => {
    const seo = (await payload.findGlobal({ slug: 'seo' as any })) as any
    expect(seo).toBeTruthy()
  })
})

describe('media', () => {
  test('alt text is required', async () => {
    await expect(
      payload.create({
        collection: 'media',
        data: {} as any,
        file: { data: Buffer.from('<svg xmlns="http://www.w3.org/2000/svg"/>'), mimetype: 'image/svg+xml', name: 'a.svg', size: 40 },
      }),
    ).rejects.toThrow()
  })
})
