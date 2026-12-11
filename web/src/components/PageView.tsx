import { draftMode } from 'next/headers'
import type { Page } from '@/payload-types'
import { RenderBlocks } from '@/blocks/RenderBlocks'
import { LivePreviewListener } from './LivePreviewListener'

/** Renders a page's sections. Pages that don't open with a welcome banner get a simple title header. */
export async function PageView({ page }: { page: Page }) {
  const { isEnabled: draft } = await draftMode()
  const blocks = page.layout ?? []
  const startsWithHero = blocks[0]?.blockType === 'hero'
  return (
    <>
      {draft && <LivePreviewListener />}
      {!startsWithHero && (
        <header className="bg-lilac-20">
          <div className="mx-auto max-w-6xl px-6 pt-16 pb-12 md:pt-24 md:pb-16">
            <h1 id="page-title" className="text-4xl md:text-[3.4rem]">{page.title}</h1>
          </div>
        </header>
      )}
      <RenderBlocks blocks={blocks} />
    </>
  )
}
