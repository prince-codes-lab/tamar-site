/**
 * Dear Tamar brand tokens — the single source of truth for colour in code.
 * Source: Brand Guideline §3.1 (Deep Navy, Soft Lilac, Gold; tints 80/60/40/20%).
 *
 * Rules enforced by tests/unit/tokens.test.ts:
 * - Gold and lilac are never text on white/lilac (they fail WCAG AA). Gold may be text on navy.
 * - Editors only ever choose a Background name, never a raw colour.
 */
export const colors = {
  navy: '#0D1F4C',
  lilac: '#C8B8E8',
  gold: '#C9933A',
  white: '#FFFFFF',
} as const

export type TintPct = 20 | 40 | 60 | 80

const toRgb = (hex: string): [number, number, number] => {
  const h = hex.replace('#', '')
  return [0, 2, 4].map((i) => parseInt(h.slice(i, i + 2), 16)) as [number, number, number]
}

const toHex = (rgb: number[]): string =>
  '#' + rgb.map((v) => Math.round(v).toString(16).padStart(2, '0')).join('').toUpperCase()

/** A tint of `hex` at `pct`% strength, mixed with white (as in the brand guideline swatches). */
export const tint = (hex: string, pct: TintPct): string => {
  const p = pct / 100
  return toHex(toRgb(hex).map((c) => c * p + 255 * (1 - p)))
}

const luminance = (hex: string): number => {
  const [r, g, b] = toRgb(hex).map((v) => {
    const s = v / 255
    return s <= 0.03928 ? s / 12.92 : ((s + 0.055) / 1.055) ** 2.4
  })
  return 0.2126 * r + 0.7152 * g + 0.0722 * b
}

/** WCAG 2.x contrast ratio between two hex colours (1–21). */
export const contrastRatio = (fg: string, bg: string): number => {
  const [a, b] = [luminance(fg), luminance(bg)].sort((x, y) => y - x)
  return (a + 0.05) / (b + 0.05)
}

export const BACKGROUNDS = ['white', 'lilac', 'navy'] as const
export type Background = (typeof BACKGROUNDS)[number]

export const BACKGROUND_LABELS: Record<Background, string> = {
  white: 'White',
  lilac: 'Lilac wash',
  navy: 'Navy',
}

export const backgroundTheme: Record<
  Background,
  { bg: string; text: string; heading: string; accent: string }
> = {
  white: { bg: colors.white, text: colors.navy, heading: colors.navy, accent: colors.gold },
  lilac: { bg: tint(colors.lilac, 40), text: colors.navy, heading: colors.navy, accent: colors.navy },
  navy: { bg: colors.navy, text: colors.white, heading: colors.white, accent: colors.gold },
}
