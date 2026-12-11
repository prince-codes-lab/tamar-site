/**
 * Pressing Escape twice within `windowMs` leaves the site.
 * Any other key resets the count, so a single stray Escape (e.g. closing a menu) never exits.
 */
export function createEscHandler(
  onExit: () => void,
  windowMs = 1000,
  now: () => number = () => Date.now(),
): (e: Pick<KeyboardEvent, 'key'>) => void {
  let last: number | null = null
  return (e) => {
    if (e.key !== 'Escape') {
      last = null
      return
    }
    const t = now()
    if (last !== null && t - last <= windowMs) {
      last = null
      onExit()
      return
    }
    last = t
  }
}

/** Leave without adding a history entry, so "Back" does not return here. */
export function leaveSite(url: string): void {
  try {
    window.location.replace(url)
  } catch {
    window.location.href = url
  }
}
