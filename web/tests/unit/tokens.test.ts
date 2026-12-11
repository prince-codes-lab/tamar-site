import { describe, expect, test } from 'vitest'
import { colors, tint, contrastRatio, backgroundTheme, BACKGROUNDS } from '@/design/tokens'

describe('brand tokens', () => {
  test('brand hex values match the guideline', () => {
    expect(colors).toMatchObject({ navy: '#0D1F4C', lilac: '#C8B8E8', gold: '#C9933A', white: '#FFFFFF' })
  })

  test('navy body text passes AA on white and on the lilac wash', () => {
    expect(contrastRatio(colors.navy, colors.white)).toBeGreaterThanOrEqual(4.5)
    expect(contrastRatio(colors.navy, tint(colors.lilac, 40))).toBeGreaterThanOrEqual(4.5)
  })

  test('gold and lilac fail as text on white (guards the rule)', () => {
    expect(contrastRatio(colors.gold, colors.white)).toBeLessThan(4.5)
    expect(contrastRatio(colors.lilac, colors.white)).toBeLessThan(4.5)
  })

  test.each(BACKGROUNDS)('theme %s text and heading pass AA', (b) => {
    const t = backgroundTheme[b]
    expect(contrastRatio(t.text, t.bg)).toBeGreaterThanOrEqual(4.5)
    expect(contrastRatio(t.heading, t.bg)).toBeGreaterThanOrEqual(4.5)
  })

  test('tint(lilac, 20) is lighter than lilac', () => {
    expect(contrastRatio(tint(colors.lilac, 20), colors.white)).toBeLessThan(
      contrastRatio(colors.lilac, colors.white),
    )
  })

  test('background choices are exactly white, lilac, navy', () => {
    expect([...BACKGROUNDS]).toEqual(['white', 'lilac', 'navy'])
  })
})
