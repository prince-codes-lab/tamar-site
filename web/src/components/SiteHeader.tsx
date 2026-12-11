import Image from 'next/image'
import Link from 'next/link'
import type { Header } from '@/payload-types'
import { resolveLink } from '@/lib/getPageData'
import { MobileNav } from './MobileNav'

export function SiteHeader({ header }: { header: Header }) {
  const items = (header.navItems ?? [])
    .map((i) => ({ label: i.label, href: resolveLink(i as any) }))
    .filter((i): i is { label: string; href: string } => Boolean(i.href))

  return (
    <header className="relative z-40 border-b border-lilac-40 bg-white/95 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-6 px-6 py-4 md:pr-56">
        <Link href="/" className="shrink-0" aria-label="Dear Tamar — home">
          <Image
            src="/brand/dear-tamar-logo-horizontal.webp"
            alt="Dear Tamar — home"
            width={451}
            height={144}
            priority
            unoptimized // already a tiny pre-rendered WebP; the detailed SVG was slow to draw on phones
            className="h-11 w-auto md:h-12"
          />
        </Link>
        <nav aria-label="Main" className="hidden md:block">
          <ul className="flex items-center gap-7 text-[0.95rem]">
            {items.map((i) => (
              <li key={i.href + i.label}>
                <Link href={i.href} className="py-2 underline-offset-8 hover:underline">
                  {i.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <MobileNav items={items} />
      </div>
    </header>
  )
}
