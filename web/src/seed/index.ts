import type { Payload } from 'payload'
import { faqs, pillars, posts } from './content/collections'
import { NAV, pages } from './content/pages'
import { p, rt } from './richText'

const ctx = { disableRevalidate: true }
const P = '[PLACEHOLDER]'

/** Create or update a document identified by one field (so re-running never duplicates). */
async function upsert(payload: Payload, collection: string, key: string, data: Record<string, any>) {
  const found = await payload.find({
    collection: collection as any,
    where: { [key]: { equals: data[key] } },
    limit: 1,
    depth: 0,
    draft: true,
  })
  if (found.docs[0]) {
    return payload.update({ collection: collection as any, id: found.docs[0].id, data, context: ctx })
  }
  return payload.create({ collection: collection as any, data, context: ctx })
}

/**
 * Fills a fresh site with on-brand starter content. Safe to run more than once.
 * Contact details are clearly marked [PLACEHOLDER] until the founder supplies real ones.
 */
export async function seed(payload: Payload): Promise<void> {
  // First admin (only on an empty site)
  const users = await payload.count({ collection: 'users' })
  if (users.totalDocs === 0 && process.env.SEED_ADMIN_EMAIL && process.env.SEED_ADMIN_PASSWORD) {
    await payload.create({
      collection: 'users',
      data: { email: process.env.SEED_ADMIN_EMAIL, password: process.env.SEED_ADMIN_PASSWORD, name: 'Admin', role: 'admin' } as any,
    })
  }

  for (const pillar of pillars) await upsert(payload, 'pillars', 'name', { ...pillar, offers: pillar.offers.map((item) => ({ item })) })
  for (const faq of faqs) await upsert(payload, 'faqs', 'question', { ...faq })
  for (const post of posts) await upsert(payload, 'posts', 'title', { ...post, _status: 'published' })

  const ids: Record<string, string | number> = {}
  for (const page of pages) {
    const doc = await upsert(payload, 'pages', 'slug', { ...page, _status: 'published' })
    ids[page.slug] = doc.id
  }

  const pageLink = (label: string, target: string) =>
    target.startsWith('/') ? { label, type: 'url', url: target } : { label, type: 'page', page: ids[target] }

  await payload.updateGlobal({
    slug: 'header',
    context: ctx,
    data: {
      navItems: NAV.map(([label, target]) => pageLink(label, target)),
      quickExitLabel: 'Leave this site',
      quickExitUrl: 'https://www.bbc.com/weather',
    } as any,
  })

  await payload.updateGlobal({
    slug: 'footer',
    context: ctx,
    data: {
      blurb: 'Supporting survivors of sexual violence — whoever you are — toward healing and wholeness: body, mind and spirit.',
      motto: 'the story continues…',
      columns: [
        { heading: 'Explore', links: [pageLink('About us', 'about'), pageLink('How we help', 'how-we-help'), pageLink('News & stories', '/news')] },
        { heading: 'Help', links: [pageLink('Get support', 'get-support'), pageLink('Contact', 'contact'), pageLink('Privacy', 'privacy')] },
      ],
    } as any,
  })

  await payload.updateGlobal({
    slug: 'contact-settings',
    context: ctx,
    data: {
      whatsapp: `${P} +234 000 000 0000`,
      phone: `${P} +234 000 000 0001`,
      email: `${P} hello@example.org`,
      hours: `${P} Monday to Friday, 9am to 5pm. Messages sent outside these hours are answered on the next working day.`,
      emergencyNumbers: [{ label: 'Emergency services', number: `${P} 112` }],
    } as any,
  })

  await payload.updateGlobal({
    slug: 'donation',
    context: ctx,
    data: {
      intro: rt(p('Every gift helps a survivor get medical care, counselling, legal support — and the dignity of being believed.')),
      bankDetails: [
        { label: 'Account name', value: `${P} Dear Tamar` },
        { label: 'Bank', value: `${P} Bank name` },
        { label: 'Account number', value: `${P} 0000000000` },
      ],
      otherWays: rt(p('To give in another way, or to talk about a larger gift, please contact us.')),
    } as any,
  })

  await payload.updateGlobal({
    slug: 'seo',
    context: ctx,
    data: {
      siteTitle: 'Dear Tamar',
      description: 'Confidential, holistic support for survivors of sexual violence — whoever you are. You are not alone.',
    } as any,
  })
}
