import Image from 'next/image'
import type { ContactSetting, Donation, Faq, Pillar, Team } from '@/payload-types'
import type { Background } from '@/design/tokens'
import { getPayloadClient } from '@/lib/getPageData'
import { displayValue, telHref } from '@/lib/contactLinks'
import { ContactOptions } from '@/components/ContactOptions'
import { Section, SectionHeading, headingId } from './Section'
import { RichTextView } from './RichTextView'

type Base = { id?: string | null; background?: Background | null }

const PILLAR_ICON: Record<string, string> = {
  heart: 'M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10Z',
  mind: 'M9 4a4 4 0 0 0-4 4 3.5 3.5 0 0 0 0 7 4 4 0 0 0 4 4V4Zm6 0a4 4 0 0 1 4 4 3.5 3.5 0 0 1 0 7 4 4 0 0 1-4 4V4ZM9 4h6M9 19h6',
  scales: 'M12 4v16M6 20h12M5 7h14M5 7l-3 6h6l-3-6Zm14 0-3 6h6l-3-6Z',
  community: 'M8 11a3 3 0 1 0 0-6 3 3 0 0 0 0 6Zm8 0a3 3 0 1 0 0-6 3 3 0 0 0 0 6ZM3 20a5 5 0 0 1 10 0M11 20a5 5 0 0 1 10 0',
}

function PillarIcon({ name }: { name?: string | null }) {
  return (
    <span className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-lilac-40 text-navy">
      <svg aria-hidden="true" viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
        <path d={PILLAR_ICON[name ?? 'heart'] ?? PILLAR_ICON.heart} />
      </svg>
    </span>
  )
}

export async function PillarsGridView(b: Base & { heading?: string | null; intro?: string | null; pillars?: (number | Pillar)[] | null; detailed?: boolean | null }) {
  let pillars = (b.pillars ?? []).filter((p): p is Pillar => typeof p === 'object')
  if (!pillars.length) {
    const payload = await getPayloadClient()
    pillars = (await payload.find({ collection: 'pillars', sort: 'order', limit: 20, depth: 0 })).docs as Pillar[]
  }
  const onNavy = b.background === 'navy'
  const hid = headingId(b.id)

  if (b.detailed) {
    return (
      <Section background={b.background} labelledBy={hid}>
        <SectionHeading id={hid} intro={b.intro} onNavy={onNavy}>{b.heading}</SectionHeading>
        <div className="flex flex-col gap-10">
          {pillars.map((p, i) => (
            <article key={p.id} id={`pillar-${p.id}`} className={`grid gap-6 rounded-[var(--radius-soft)] p-7 md:grid-cols-[auto_1fr] md:p-10 ${onNavy ? 'bg-white/10' : 'bg-lilac-20'}`}>
              <PillarIcon name={p.icon} />
              <div>
                <p className={`text-sm font-semibold tracking-[0.14em] uppercase ${onNavy ? 'text-gold' : 'text-navy-80'}`}>Pillar {i + 1}</p>
                <h3 className="mt-1 text-2xl md:text-3xl">{p.name}</h3>
                <p className={`mt-3 text-lg ${onNavy ? 'text-white/90' : 'text-navy-80'}`}>{p.summary}</p>
                <RichTextView data={p.description} onNavy={onNavy} className="mt-4" />
                {(p.offers?.length ?? 0) > 0 && (
                  <>
                    <h4 className="mt-6 font-sans text-base font-semibold">What we offer</h4>
                    <ul className="mt-2 grid gap-2 sm:grid-cols-2">
                      {p.offers!.map((o) => (
                        <li key={o.id ?? o.item} className="flex gap-2">
                          <span aria-hidden="true" className="mt-[0.7em] h-1.5 w-1.5 shrink-0 rounded-full bg-gold" />
                          {o.item}
                        </li>
                      ))}
                    </ul>
                  </>
                )}
              </div>
            </article>
          ))}
        </div>
      </Section>
    )
  }

  return (
    <Section background={b.background} labelledBy={hid}>
      <SectionHeading id={hid} intro={b.intro} onNavy={onNavy}>{b.heading}</SectionHeading>
      <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {pillars.map((p) => (
          <li key={p.id} className={`flex flex-col gap-3 rounded-[var(--radius-soft)] p-6 ${onNavy ? 'bg-white/10' : 'bg-white shadow-[0_2px_18px_rgba(13,31,76,0.07)]'}`}>
            <PillarIcon name={p.icon} />
            <h3 className="text-xl">{p.name}</h3>
            <p className={onNavy ? 'text-white/85' : 'text-navy-80'}>{p.summary}</p>
          </li>
        ))}
      </ul>
    </Section>
  )
}

export async function FaqListView(b: Base & { heading?: string | null; category?: string | null }) {
  const payload = await getPayloadClient()
  const faqs = (await payload.find({ collection: 'faqs', where: { category: { equals: b.category ?? 'support' } }, sort: 'order', limit: 50 })).docs as Faq[]
  if (!faqs.length) return null
  const onNavy = b.background === 'navy'
  const hid = headingId(b.id)
  return (
    <Section background={b.background} narrow labelledBy={hid}>
      <SectionHeading id={hid} onNavy={onNavy}>{b.heading ?? 'Questions you may have'}</SectionHeading>
      <div className={`divide-y ${onNavy ? 'divide-white/15' : 'divide-lilac'}`}>
        {faqs.map((f) => (
          <details key={f.id} className="group py-5">
            <summary className="flex cursor-pointer list-none items-start justify-between gap-6 text-lg font-semibold">
              {f.question}
              <span aria-hidden="true" className="mt-1 text-xl transition-transform group-open:rotate-45">+</span>
            </summary>
            <RichTextView data={f.answer} onNavy={onNavy} className="mt-3" />
          </details>
        ))}
      </div>
    </Section>
  )
}

export async function TeamGridView(b: Base & { heading?: string | null; intro?: string | null }) {
  const payload = await getPayloadClient()
  const team = (await payload.find({ collection: 'team', sort: 'order', limit: 50, depth: 1 })).docs as Team[]
  if (!team.length) return null
  const onNavy = b.background === 'navy'
  const hid = headingId(b.id)
  return (
    <Section background={b.background} labelledBy={hid}>
      <SectionHeading id={hid} intro={b.intro} onNavy={onNavy}>{b.heading ?? 'Our team'}</SectionHeading>
      <ul className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
        {team.map((m) => {
          const photo = m.photo && typeof m.photo === 'object' ? m.photo : null
          const initials = m.name.split(/\s+/).map((s) => s[0]).slice(0, 2).join('')
          return (
            <li key={m.id} className="flex gap-4">
              {photo?.url ? (
                <Image src={photo.sizes?.card?.url || photo.url} alt="" width={80} height={80} className="h-20 w-20 shrink-0 rounded-full object-cover" />
              ) : (
                <span aria-hidden="true" className="flex h-20 w-20 shrink-0 items-center justify-center rounded-full bg-lilac-40 font-serif text-2xl text-navy">
                  {initials}
                </span>
              )}
              <div>
                <h3 className="text-xl">{m.name}</h3>
                {m.role && <p className={`text-[0.95rem] font-medium ${onNavy ? 'text-gold' : 'text-navy-80'}`}>{m.role}</p>}
                {m.bio && <p className={`mt-2 text-[0.95rem] ${onNavy ? 'text-white/85' : 'text-navy-80'}`}>{m.bio}</p>}
              </div>
            </li>
          )
        })}
      </ul>
    </Section>
  )
}

export async function DonateDetailsView(b: Base & { heading?: string | null }) {
  const payload = await getPayloadClient()
  const d = (await payload.findGlobal({ slug: 'donation' })) as Donation
  const onNavy = b.background === 'navy'
  const hid = headingId(b.id)
  return (
    <Section background={b.background ?? 'lilac'} labelledBy={hid}>
      <div className="grid gap-10 md:grid-cols-2">
        <div>
          <h2 id={hid} className="text-3xl md:text-[2.4rem]">{b.heading ?? 'Give'}</h2>
          <RichTextView data={d.intro} onNavy={onNavy} className="mt-4" />
        </div>
        <div className={`rounded-[var(--radius-soft)] p-7 ${onNavy ? 'bg-white/10' : 'bg-white'}`}>
          {(d.bankDetails?.length ?? 0) > 0 && (
            <dl className="grid grid-cols-[auto_1fr] gap-x-6 gap-y-3">
              {d.bankDetails!.map((row) => (
                <div key={row.id ?? row.label} className="contents">
                  <dt className={onNavy ? 'text-white/80' : 'text-navy-80'}>{row.label}</dt>
                  <dd className="font-semibold break-words">{displayValue(row.value)}</dd>
                </div>
              ))}
            </dl>
          )}
          <RichTextView data={d.otherWays} onNavy={onNavy} className="mt-6" />
        </div>
      </div>
    </Section>
  )
}

export function ContactOptionsBlockView(b: Base & { heading?: string | null; intro?: string | null; showHours?: boolean | null; contact: ContactSetting }) {
  const onNavy = b.background === 'navy'
  const hid = headingId(b.id)
  return (
    <Section background={b.background} labelledBy={hid}>
      <SectionHeading id={hid} intro={b.intro} onNavy={onNavy}>{b.heading}</SectionHeading>
      <ContactOptions contact={b.contact} onNavy={onNavy} />
      {b.showHours !== false && b.contact.hours && (
        <p className={`mt-6 whitespace-pre-line ${onNavy ? 'text-white/85' : 'text-navy-80'}`}>{b.contact.hours}</p>
      )}
    </Section>
  )
}

export function EmergencyNoticeView(b: Base & { heading?: string | null; body?: string | null; contact: ContactSetting }) {
  const numbers = b.contact.emergencyNumbers ?? []
  const onNavy = b.background === 'navy'
  return (
    <Section background={b.background} narrow>
      <div role="note" className={`rounded-[var(--radius-soft)] border-l-4 border-gold p-6 md:p-8 ${onNavy ? 'bg-white/10' : 'bg-gold-20'}`}>
        <h2 className="font-sans text-xl font-semibold">{b.heading ?? 'If you are in immediate danger'}</h2>
        {b.body && <p className="mt-2">{b.body}</p>}
        {numbers.length > 0 && (
          <ul className="mt-4 flex flex-wrap gap-x-8 gap-y-2">
            {numbers.map((n) => {
              const href = telHref(n.number)
              return (
                <li key={n.id ?? n.label}>
                  <span className="font-semibold">{n.label}:</span>{' '}
                  {href ? <a href={href} className="underline underline-offset-4">{displayValue(n.number)}</a> : displayValue(n.number)}
                </li>
              )
            })}
          </ul>
        )}
      </div>
    </Section>
  )
}
