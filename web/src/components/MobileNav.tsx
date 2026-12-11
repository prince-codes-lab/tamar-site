'use client'

import Link from 'next/link'
import { useState } from 'react'

export function MobileNav({ items }: { items: { label: string; href: string }[] }) {
  const [open, setOpen] = useState(false)
  return (
    <div className="md:hidden">
      <button
        type="button"
        aria-expanded={open}
        aria-controls="mobile-menu"
        onClick={() => setOpen((o) => !o)}
        className="inline-flex min-h-11 items-center gap-2 rounded-full border border-lilac px-4 py-2 text-[0.95rem] font-medium"
      >
        <span aria-hidden="true" className="text-lg leading-none">
          {open ? '×' : '≡'}
        </span>
        Menu
      </button>
      <nav
        id="mobile-menu"
        aria-label="Main"
        hidden={!open}
        className="absolute inset-x-0 top-full border-t border-lilac-40 bg-white px-6 pt-4 pb-8 shadow-[0_12px_24px_rgba(13,31,76,0.08)]"
      >
        <ul className="flex flex-col gap-1">
          {items.map((i) => (
            <li key={i.href + i.label}>
              <Link href={i.href} onClick={() => setOpen(false)} className="block rounded-lg px-2 py-3 text-lg">
                {i.label}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </div>
  )
}
