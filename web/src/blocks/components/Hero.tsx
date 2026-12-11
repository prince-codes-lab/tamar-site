import type { ContactSetting } from '@/payload-types'
import { ContactOptions } from '@/components/ContactOptions'
import { Butterfly } from '@/components/motifs/Butterfly'
import { WaterLines } from '@/components/motifs/WaterLines'
import type { Background } from '@/design/tokens'

type HeroProps = {
  heading: string
  subheading?: string | null
  showContactOptions?: boolean | null
  confidentialityLine?: string | null
  background?: Background | null
  contact: ContactSetting
}

const surface: Record<Background, string> = {
  white: 'bg-white text-navy',
  lilac: 'bg-lilac-20 text-navy',
  navy: 'bg-navy text-white',
}

/** The welcome banner — the survivor's first moment on the site. Calm, warm, and one step from a person. */
export function Hero({ heading, subheading, showContactOptions, confidentialityLine, background, contact }: HeroProps) {
  const bg = (background ?? 'lilac') as Background
  const onNavy = bg === 'navy'
  return (
    <section className={`relative overflow-hidden ${surface[bg]}`} aria-labelledby="page-title">
      {/* The bridge arc from the logo, as a quiet horizon */}
      <svg
        aria-hidden="true"
        viewBox="0 0 1440 320"
        preserveAspectRatio="none"
        className={`pointer-events-none absolute inset-x-0 bottom-0 h-40 w-full md:h-56 ${onNavy ? 'text-white/5' : 'text-lilac-40'}`}
      >
        <path fill="currentColor" d="M0 320V210c240-120 480-170 720-170s480 50 720 170v110Z" />
      </svg>
      <Butterfly className={`absolute top-10 right-[12%] hidden h-7 w-7 rotate-12 md:block ${onNavy ? 'text-lilac' : 'text-navy'} opacity-70`} />
      <Butterfly className={`absolute top-28 left-[8%] hidden h-5 w-5 -rotate-12 md:block ${onNavy ? 'text-lilac' : 'text-navy'} opacity-50`} />

      <div className="fade-in relative mx-auto max-w-6xl px-6 pt-14 pb-16 md:pt-24 md:pb-28">
        <div className="max-w-3xl">
          <h1 id="page-title" className="text-[2.6rem] leading-[1.1] md:text-[4.2rem]">
            {heading}
          </h1>
          <WaterLines className={`mt-5 w-24 ${onNavy ? 'text-gold' : 'text-navy/40'}`} />
          {subheading && (
            <p className={`mt-5 max-w-2xl text-lg md:text-xl ${onNavy ? 'text-white/90' : 'text-navy-80'}`}>{subheading}</p>
          )}
        </div>
        {showContactOptions !== false && (
          <div className="mt-8 md:mt-12">
            <ContactOptions contact={contact} onNavy={onNavy} />
          </div>
        )}
        {confidentialityLine && (
          <p className={`mt-6 flex items-center gap-2 text-[0.95rem] ${onNavy ? 'text-white/85' : 'text-navy-80'}`}>
            <svg aria-hidden="true" viewBox="0 0 24 24" className="h-4 w-4 shrink-0" fill="none" stroke="currentColor" strokeWidth="1.8">
              <rect x="5" y="11" width="14" height="9" rx="2" />
              <path d="M8 11V8a4 4 0 0 1 8 0v3" />
            </svg>
            {confidentialityLine}
          </p>
        )}
      </div>
    </section>
  )
}
