/** The three flowing water lines from the logo (hope, renewal). Decorative only. */
export function WaterLines({ className = '', color = 'currentColor' }: { className?: string; color?: string }) {
  return (
    <svg
      aria-hidden="true"
      focusable="false"
      viewBox="0 0 120 28"
      className={className}
      fill="none"
      stroke={color}
      strokeWidth="2.2"
      strokeLinecap="round"
    >
      <path d="M22 5c8-4 14 4 22 0s14-4 22 0 14 4 22 0 10-3 12-2" />
      <path d="M8 14c9-4 15 4 24 0s15-4 24 0 15 4 24 0 15-4 24 0 8 2 8 2" />
      <path d="M22 23c8-4 14 4 22 0s14-4 22 0 14 4 22 0" />
    </svg>
  )
}
