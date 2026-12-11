import type { Page } from '@/payload-types'
import { getGlobals } from '@/lib/getPageData'
import { Hero } from './components/Hero'
import { CtaBandView, DividerView, ImageTextView, QuoteView, RichTextBlockView, StepsView, ValuesView } from './components/ContentBlocks'
import {
  ContactOptionsBlockView,
  DonateDetailsView,
  EmergencyNoticeView,
  FaqListView,
  PillarsGridView,
  TeamGridView,
} from './components/DataBlocks'
import { FormBlockView } from './components/FormBlockView'

type Blocks = NonNullable<Page['layout']>

export async function RenderBlocks({ blocks }: { blocks: Blocks }) {
  const { contact } = await getGlobals()
  return (
    <>
      {blocks.map((block, i) => {
        const key = block.id ?? `${block.blockType}-${i}`
        const b = block as any
        switch (block.blockType) {
          case 'hero':
            return <Hero key={key} {...b} contact={contact} />
          case 'contactOptions':
            return <ContactOptionsBlockView key={key} {...b} contact={contact} />
          case 'steps':
            return <StepsView key={key} {...b} />
          case 'pillarsGrid':
            return <PillarsGridView key={key} {...b} />
          case 'richText':
            return <RichTextBlockView key={key} {...b} />
          case 'imageText':
            return <ImageTextView key={key} {...b} />
          case 'quote':
            return <QuoteView key={key} {...b} />
          case 'values':
            return <ValuesView key={key} {...b} />
          case 'ctaBand':
            return <CtaBandView key={key} {...b} />
          case 'faqList':
            return <FaqListView key={key} {...b} />
          case 'teamGrid':
            return <TeamGridView key={key} {...b} />
          case 'donateDetails':
            return <DonateDetailsView key={key} {...b} />
          case 'form':
            return <FormBlockView key={key} {...b} />
          case 'divider':
            return <DividerView key={key} {...b} />
          case 'emergencyNotice':
            return <EmergencyNoticeView key={key} {...b} contact={contact} />
          default:
            return null
        }
      })}
    </>
  )
}
