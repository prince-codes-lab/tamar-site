import type { Background } from '@/design/tokens'
import { SubmissionForm } from '@/components/SubmissionForm'
import { Section, SectionHeading, headingId } from './Section'

type FormType = 'survivor' | 'volunteer' | 'partner' | 'general'

export function FormBlockView(b: {
  id?: string | null
  background?: Background | null
  formType: FormType
  heading?: string | null
  intro?: string | null
}) {
  const hid = headingId(b.id)
  const onNavy = b.background === 'navy'
  return (
    <Section background={b.background} narrow labelledBy={hid}>
      <SectionHeading id={hid} intro={b.intro} onNavy={onNavy}>{b.heading}</SectionHeading>
      <SubmissionForm formType={b.formType} onNavy={onNavy} />
    </Section>
  )
}
