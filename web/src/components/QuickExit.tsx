'use client'

import { useEffect } from 'react'
import { createEscHandler, leaveSite } from '@/lib/quickExit'

/**
 * "Leave this site" — always visible. A real link, so it works even before JavaScript loads;
 * with JavaScript it replaces the history entry so "Back" does not return here. Esc twice also leaves.
 */
export function QuickExit({ label, url }: { label: string; url: string }) {
  useEffect(() => {
    const handler = createEscHandler(() => leaveSite(url))
    window.addEventListener('keydown', handler)
    return () => window.removeEventListener('keydown', handler)
  }, [url])

  return (
    <a
      href={url}
      rel="noreferrer"
      data-quick-exit
      onClick={(e) => {
        e.preventDefault()
        leaveSite(url)
      }}
      className="fixed right-4 bottom-4 z-50 inline-flex min-h-11 min-w-11 items-center gap-2 rounded-full bg-navy px-5 py-3 text-[0.9rem] font-semibold text-white shadow-[0_6px_24px_rgba(13,31,76,0.25)] transition-colors hover:bg-navy-80 md:top-5 md:bottom-auto"
    >
      <span aria-hidden="true">✕</span>
      {label}
    </a>
  )
}
