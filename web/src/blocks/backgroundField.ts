import type { SelectField } from 'payload'
import { BACKGROUNDS, BACKGROUND_LABELS } from '@/design/tokens'

/** The only colour choice editors ever get: a named, brand-safe background. */
export const backgroundField = (defaultValue: (typeof BACKGROUNDS)[number] = 'white'): SelectField => ({
  name: 'background',
  type: 'select',
  defaultValue,
  required: true,
  options: BACKGROUNDS.map((value) => ({ label: BACKGROUND_LABELS[value], value })),
  admin: { description: 'The colour behind this section.' },
})
