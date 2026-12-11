/** A small butterfly (transformation, freedom), echoing the logo. Decorative only. */
export function Butterfly({ className = '', color = 'currentColor' }: { className?: string; color?: string }) {
  return (
    <svg aria-hidden="true" focusable="false" viewBox="0 0 32 28" className={className} fill={color}>
      <path d="M15.2 13.5C13 8.6 8.6 3.2 4.2 2.4 1.3 1.9.6 4.6 1.7 7.6c1.2 3.2 4.1 5.2 7.4 5.9-3 .9-5 3.3-4.5 6.2.5 3 3.6 3.9 6.3 1.8 2.2-1.7 3.6-4.6 4.3-8Z" />
      <path d="M16.8 13.5C19 8.6 23.4 3.2 27.8 2.4c2.9-.5 3.6 2.2 2.5 5.2-1.2 3.2-4.1 5.2-7.4 5.9 3 .9 5 3.3 4.5 6.2-.5 3-3.6 3.9-6.3 1.8-2.2-1.7-3.6-4.6-4.3-8Z" opacity=".85" />
      <rect x="15.3" y="8" width="1.4" height="14" rx=".7" />
    </svg>
  )
}
