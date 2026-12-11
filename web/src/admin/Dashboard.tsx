import type { ServerProps } from 'payload'
import Link from 'next/link'
import { getDashboardData } from './getDashboardData'

type Card = { href: string; title: string; body: string; emphasis?: boolean }

/** Big, friendly shortcuts at the top of the portal's home screen. */
export default async function Dashboard({ payload, user }: ServerProps) {
  const { newMessages, homePageId } = await getDashboardData(payload, user)
  const name = (user as { name?: string } | undefined)?.name?.split(' ')[0] || 'there'
  const role = (user as { role?: string } | undefined)?.role

  const cards: Card[] = []
  if (newMessages !== null)
    cards.push({
      href: '/admin/collections/submissions?where[status][equals]=new',
      title: `New messages (${newMessages})`,
      body: newMessages ? 'People who have reached out and are waiting to hear from us.' : 'No new messages right now.',
      emphasis: newMessages > 0,
    })
  if (role !== 'caseworker') {
    cards.push(
      {
        href: homePageId ? `/admin/collections/pages/${homePageId}` : '/admin/collections/pages',
        title: 'Edit homepage',
        body: 'Change the words, sections and images on the front page.',
      },
      {
        href: '/admin/globals/contact-settings',
        title: 'Update contact details & hours',
        body: 'WhatsApp, phone, email, opening hours and emergency numbers.',
      },
      { href: '/admin/collections/posts/create', title: 'Add news or a story', body: 'Share an update from our work.' },
      { href: '/admin/collections/pages', title: 'All pages', body: 'Every page of the website.' },
    )
  }
  cards.push({ href: '/admin/help', title: 'Help: how to use this portal', body: 'Simple, step-by-step guidance.' })

  return (
    <div className="dt-dashboard">
      <h1 className="dt-dashboard__hello">Hello {name}. What would you like to do today?</h1>
      <ul className="dt-dashboard__grid">
        {cards.map((c) => (
          <li key={c.href}>
            <Link href={c.href} className={`dt-card${c.emphasis ? ' dt-card--emphasis' : ''}`}>
              <span className="dt-card__title">{c.title}</span>
              <span className="dt-card__body">{c.body}</span>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  )
}
