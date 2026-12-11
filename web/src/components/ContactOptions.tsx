import type { ContactSetting } from '@/payload-types'
import { displayValue, mailtoHref, telHref, whatsappHref } from '@/lib/contactLinks'

type Option = { key: string; href: string; title: string; short: string; detail: string; note: string; icon: React.ReactNode }

const Icon = ({ d }: { d: string }) => (
  <svg aria-hidden="true" viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
    <path d={d} />
  </svg>
)

/**
 * Up to three calm ways to reach a person. Any option whose detail is missing or invalid is hidden,
 * so a blank field never shows a broken link.
 */
export function ContactOptions({ contact, onNavy = false }: { contact: ContactSetting; onNavy?: boolean }) {
  const options: Option[] = []
  const wa = whatsappHref(contact.whatsapp)
  const tel = telHref(contact.phone)
  const mail = mailtoHref(contact.email)
  if (wa)
    options.push({
      key: 'wa',
      href: wa,
      title: 'Message us on WhatsApp',
      short: 'WhatsApp',
      detail: displayValue(contact.whatsapp),
      note: 'Write privately, at your own pace.',
      icon: <Icon d="M4 20l1.3-3.9A8 8 0 1 1 8 18.7L4 20Z M9 9.5c0 3 2.5 5.5 5.5 5.5l1-1.5-2-1-1 .8a4 4 0 0 1-1.8-1.8l.8-1-1-2L9 9.5Z" />,
    })
  if (tel)
    options.push({
      key: 'tel',
      href: tel,
      title: 'Call us',
      short: 'Call',
      detail: displayValue(contact.phone),
      note: 'Talk to someone who will listen.',
      icon: <Icon d="M5 4h3l2 5-2.5 1.5a11 11 0 0 0 6 6L15 14l5 2v3a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2Z" />,
    })
  if (mail)
    options.push({
      key: 'mail',
      href: mail,
      title: 'Email us',
      short: 'Email',
      detail: displayValue(contact.email),
      note: 'Share as much or as little as you like.',
      icon: <Icon d="M3 6h18v12H3z M3 7l9 6 9-6" />,
    })

  if (!options.length) return null

  return (
    // Phones: a compact row of three, so every option is visible without scrolling. Larger screens: full cards.
    <ul className={`grid gap-3 sm:gap-4 ${options.length === 1 ? 'grid-cols-1' : options.length === 2 ? 'grid-cols-2' : 'grid-cols-3'}`}>
      {options.map((o) => (
        <li key={o.key}>
          <a
            href={o.href}
            className={`group flex h-full flex-col items-center gap-2 rounded-[var(--radius-soft)] px-2 py-4 text-center transition-colors sm:items-start sm:p-5 sm:text-left ${
              onNavy ? 'bg-white/10 text-white hover:bg-white/15' : 'bg-white text-navy shadow-[0_2px_18px_rgba(13,31,76,0.07)] hover:bg-lilac-20'
            }`}
          >
            <span className={`inline-flex h-11 w-11 items-center justify-center rounded-full ${onNavy ? 'bg-white/15' : 'bg-lilac-40'}`}>
              {o.icon}
            </span>
            <span className="text-[0.95rem] font-semibold sm:hidden">{o.short}</span>
            <span className="hidden text-lg font-semibold sm:inline">{o.title}</span>
            <span className="hidden text-[0.95rem] break-words sm:inline">{o.detail}</span>
            <span className={`hidden text-[0.9rem] sm:inline ${onNavy ? 'text-white/80' : 'text-navy-80'}`}>{o.note}</span>
          </a>
        </li>
      ))}
    </ul>
  )
}
