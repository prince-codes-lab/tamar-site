import type { Background } from '@/design/tokens'
import { Section, SectionHeading, headingId } from './Section'

type FormType = 'survivor' | 'volunteer' | 'partner' | 'general'

// Task 7 replaces the placeholder with <SubmissionForm formType />.
export function FormBlockView(b: { id?: string | null; background?: Background | null; formType: FormType; heading?: string | null; intro?: string | null }) {
  const hid = headingId(b.id)
  return (
    <Section background={b.background} narrow labelledBy={hid}>
      <SectionHeading id={hid} intro={b.intro} onNavy={b.background === 'navy'}>{b.heading}</SectionHeading>
      <p data-form-type={b.formType}>This form is coming soon.</p>
    </Section>
  )
}
