import Image from 'next/image'
import Link from 'next/link'
import type { Media } from '@/payload-types'
import type { Background } from '@/design/tokens'
import { resolveLink } from '@/lib/getPageData'
import { Butterfly } from '@/components/motifs/Butterfly'
import { WaterLines } from '@/components/motifs/WaterLines'
import { Section, SectionHeading, headingId } from './Section'
import { RichTextView } from './RichTextView'

type Base = { id?: string | null; background?: Background | null }

export function StepsView(b: Base & { heading?: string | null; intro?: string | null; items?: { id?: string | null; title: string; body?: string | null }[] | null }) {
  const onNavy = b.background === 'navy'
  const hid = headingId(b.id)
  return (
    <Section background={b.background} labelledBy={hid}>
      <SectionHeading id={hid} intro={b.intro} onNavy={onNavy}>{b.heading}</SectionHeading>
      <ol className="grid gap-8 md:grid-cols-3">
        {(b.items ?? []).map((s, i) => (
          <li key={s.id ?? i} className="flex flex-col gap-3">
            <span aria-hidden="true" className={`flex h-12 w-12 items-center justify-center rounded-full font-serif text-xl ${onNavy ? 'bg-white text-navy' : 'bg-navy text-gold'}`}>
              {i + 1}
            </span>
            <h3 className="text-xl">{s.title}</h3>
            {s.body && <p className={onNavy ? 'text-white/85' : 'text-navy-80'}>{s.body}</p>}
          </li>
        ))}
      </ol>
    </Section>
  )
}

export function RichTextBlockView(b: Base & { heading?: string | null; content?: unknown }) {
  const hid = headingId(b.id)
  return (
    <Section background={b.background} narrow labelledBy={hid}>
      {b.heading && <h2 id={hid} className="mb-6 text-3xl md:text-[2.4rem]">{b.heading}</h2>}
      <RichTextView data={b.content} onNavy={b.background === 'navy'} />
    </Section>
  )
}

export function ImageTextView(b: Base & { heading?: string | null; body?: unknown; image?: number | Media | null; imageSide?: 'left' | 'right' | null }) {
  const img = b.image && typeof b.image === 'object' ? b.image : null
  const src = img?.sizes?.card?.url || img?.url
  const hid = headingId(b.id)
  return (
    <Section background={b.background} labelledBy={hid}>
      <div className={`grid items-center gap-10 ${src ? 'md:grid-cols-2' : ''}`}>
        <div className={b.imageSide === 'left' ? 'md:order-2' : ''}>
          {b.heading && <h2 id={hid} className="mb-6 text-3xl md:text-[2.4rem]">{b.heading}</h2>}
          <RichTextView data={b.body} onNavy={b.background === 'navy'} />
        </div>
        {src && (
          <Image
            src={src}
            alt={img?.alt ?? ''}
            width={img?.sizes?.card?.width || img?.width || 768}
            height={img?.sizes?.card?.height || img?.height || 512}
            className="h-auto w-full rounded-[var(--radius-soft)] object-cover"
          />
        )}
      </div>
    </Section>
  )
}

export function QuoteView(b: Base & { text: string; attribution?: string | null }) {
  const onNavy = b.background === 'navy'
  return (
    <Section background={b.background ?? 'lilac'} narrow>
      <figure className="text-center">
        <Butterfly className={`mx-auto mb-6 h-8 w-8 ${onNavy ? 'text-lilac' : 'text-navy'}`} />
        <blockquote className="font-serif text-2xl leading-snug italic md:text-[2.2rem]">“{b.text}”</blockquote>
        {b.attribution && <figcaption className={`mt-6 ${onNavy ? 'text-white/80' : 'text-navy-80'}`}>— {b.attribution}</figcaption>}
      </figure>
    </Section>
  )
}

export function ValuesView(b: Base & { heading?: string | null; intro?: string | null; items?: { id?: string | null; title: string; body?: string | null }[] | null }) {
  const onNavy = b.background === 'navy'
  const hid = headingId(b.id)
  return (
    <Section background={b.background} labelledBy={hid}>
      <SectionHeading id={hid} intro={b.intro} onNavy={onNavy}>{b.heading}</SectionHeading>
      <ul className="grid gap-x-10 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
        {(b.items ?? []).map((v, i) => (
          <li key={v.id ?? i}>
            <WaterLines className={`mb-3 w-14 ${onNavy ? 'text-gold' : 'text-navy/40'}`} />
            <h3 className="text-2xl">{v.title}</h3>
            {v.body && <p className={`mt-2 ${onNavy ? 'text-white/85' : 'text-navy-80'}`}>{v.body}</p>}
          </li>
        ))}
      </ul>
    </Section>
  )
}

export function CtaBandView(b: Base & { heading: string; body?: string | null; buttons?: any[] | null }) {
  const bg = (b.background ?? 'navy') as Background
  const onNavy = bg === 'navy'
  const hid = headingId(b.id)
  return (
    <Section background={bg} labelledBy={hid}>
      <div className="flex flex-col items-start gap-6 md:flex-row md:items-center md:justify-between">
        <div className="max-w-2xl">
          <h2 id={hid} className="text-3xl md:text-[2.4rem]">{b.heading}</h2>
          {b.body && <p className={`mt-3 text-lg ${onNavy ? 'text-white/85' : 'text-navy-80'}`}>{b.body}</p>}
        </div>
        <div className="flex flex-wrap gap-3">
          {(b.buttons ?? []).map((btn, i) => {
            const href = resolveLink(btn)
            if (!href) return null
            const primary = i === 0
            const cls = onNavy
              ? primary
                ? 'bg-white text-navy hover:bg-lilac-20'
                : 'border border-white/60 text-white hover:bg-white/10'
              : primary
                ? 'bg-navy text-white hover:bg-navy-80'
                : 'border border-navy text-navy hover:bg-lilac-20'
            return (
              <Link key={btn.id ?? i} href={href} className={`inline-flex min-h-11 items-center rounded-full px-6 py-3 font-semibold transition-colors ${cls}`}>
                {btn.label}
              </Link>
            )
          })}
        </div>
      </div>
    </Section>
  )
}

export function DividerView({ style }: { style?: 'waterLines' | 'butterfly' | null }) {
  return (
    <div aria-hidden="true" className="flex justify-center bg-white py-6">
      {style === 'butterfly' ? <Butterfly className="h-7 w-7 text-navy/60" /> : <WaterLines className="w-28 text-gold" />}
    </div>
  )
}
