import Image from 'next/image'
import Link from 'next/link'
import type { ContactSetting, Footer } from '@/payload-types'
import { displayValue, mailtoHref, telHref, whatsappHref } from '@/lib/contactLinks'
import { resolveLink } from '@/lib/getPageData'
import { WaterLines } from './motifs/WaterLines'

export function SiteFooter({ footer, contact }: { footer: Footer; contact: ContactSetting }) {
  const wa = whatsappHref(contact.whatsapp)
  const tel = telHref(contact.phone)
  const mail = mailtoHref(contact.email)

  return (
    <footer className="bg-navy text-white">
      <div className="mx-auto grid max-w-6xl gap-12 px-6 pt-20 pb-28 md:grid-cols-[1.3fr_1fr_1fr] md:pb-16">
        <div>
          <Image
            src="/brand/dear-tamar-logo-stacked-on-navy.webp"
            alt="Dear Tamar"
            width={399}
            height={288}
            unoptimized
            className="h-24 w-auto"
          />
          {footer.blurb && <p className="mt-6 max-w-sm text-white/85">{footer.blurb}</p>}
          {footer.motto && <p className="mt-6 font-serif text-xl text-lilac italic">{footer.motto}</p>}
          <WaterLines className="mt-4 w-24 text-gold" />
        </div>

        <div>
          <h2 className="font-sans text-sm font-semibold tracking-[0.14em] text-gold uppercase">Talk to us</h2>
          <ul className="mt-4 space-y-2 text-white/90">
            {wa && (
              <li>
                <a href={wa} className="hover:underline">WhatsApp: {displayValue(contact.whatsapp)}</a>
              </li>
            )}
            {tel && (
              <li>
                <a href={tel} className="hover:underline">Phone: {displayValue(contact.phone)}</a>
              </li>
            )}
            {mail && (
              <li>
                <a href={mail} className="hover:underline">Email: {displayValue(contact.email)}</a>
              </li>
            )}
          </ul>
          {contact.hours && <p className="mt-4 text-sm whitespace-pre-line text-white/75">{contact.hours}</p>}
          {(contact.emergencyNumbers?.length ?? 0) > 0 && (
            <div className="mt-6 rounded-2xl bg-white/8 p-4">
              <p className="text-sm font-semibold">If you are in immediate danger, call:</p>
              <ul className="mt-1 text-sm text-white/90">
                {contact.emergencyNumbers!.map((n) => (
                  <li key={n.id ?? n.label}>
                    {n.label}:{' '}
                    {telHref(n.number) ? (
                      <a className="underline" href={telHref(n.number)!}>{displayValue(n.number)}</a>
                    ) : (
                      displayValue(n.number)
                    )}
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>

        <div className="grid gap-8">
          {(footer.columns ?? []).map((col) => (
            <div key={col.id ?? col.heading}>
              <h2 className="font-sans text-sm font-semibold tracking-[0.14em] text-gold uppercase">{col.heading}</h2>
              <ul className="mt-4 space-y-2">
                {(col.links ?? []).map((l) => {
                  const href = resolveLink(l as any)
                  return href ? (
                    <li key={l.id ?? l.label}>
                      <Link href={href} className="text-white/90 hover:underline">{l.label}</Link>
                    </li>
                  ) : null
                })}
              </ul>
            </div>
          ))}
        </div>
      </div>
      <div className="border-t border-white/10">
        <p className="mx-auto max-w-6xl px-6 py-6 pb-24 text-sm text-white/75 md:pb-6">
          You can leave this site quickly at any time using the button in the corner, or by pressing Esc twice.
          <span className="mt-1 block">© {new Date().getFullYear()} Dear Tamar.</span>
        </p>
      </div>
    </footer>
  )
}
