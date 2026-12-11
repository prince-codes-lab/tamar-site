import type { ReactNode } from 'react'
import type { Background } from '@/design/tokens'

const surface: Record<Background, string> = {
  white: 'bg-white text-navy',
  lilac: 'bg-lilac-40 text-navy',
  navy: 'bg-navy text-white',
}

/** Every block sits in a Section: generous spacing and one of three brand-safe backgrounds. */
export function Section({
  background = 'white',
  children,
  className = '',
  narrow = false,
  labelledBy,
}: {
  background?: Background | null
  children: ReactNode
  className?: string
  narrow?: boolean
  labelledBy?: string
}) {
  const bg = (background ?? 'white') as Background
  return (
    <section data-bg={bg} aria-labelledby={labelledBy} className={`${surface[bg]} py-16 md:py-24 ${className}`}>
      <div className={`mx-auto px-6 ${narrow ? 'max-w-3xl' : 'max-w-6xl'}`}>{children}</div>
    </section>
  )
}

export function SectionHeading({
  id,
  children,
  intro,
  center = false,
  onNavy = false,
}: {
  id?: string
  children?: ReactNode
  intro?: string | null
  center?: boolean
  onNavy?: boolean
}) {
  if (!children && !intro) return null
  return (
    <div className={`mb-10 md:mb-14 ${center ? 'mx-auto text-center' : ''} max-w-2xl`}>
      {children && (
        <h2 id={id} className="text-3xl md:text-[2.6rem]">
          {children}
        </h2>
      )}
      {intro && <p className={`mt-4 text-lg ${onNavy ? 'text-white/85' : 'text-navy-80'}`}>{intro}</p>}
    </div>
  )
}

export const headingId = (blockId?: string | null, suffix = 'h') => (blockId ? `${suffix}-${blockId}` : undefined)
