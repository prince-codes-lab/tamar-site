import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { draftMode } from 'next/headers'
import { notFound } from 'next/navigation'
import { getPayloadClient, getPostBySlug } from '@/lib/getPageData'
import { RichTextView } from '@/blocks/components/RichTextView'
import { LivePreviewListener } from '@/components/LivePreviewListener'

type Props = { params: Promise<{ slug: string }> }

export async function generateStaticParams() {
  try {
    const payload = await getPayloadClient()
    const posts = await payload.find({
      collection: 'posts',
      where: { _status: { equals: 'published' } },
      limit: 200,
      depth: 0,
      select: { slug: true },
    })
    return posts.docs.map((p) => ({ slug: p.slug as string }))
  } catch {
    return []
  }
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const post = await getPostBySlug(slug)
  return post ? { title: post.title, description: post.excerpt ?? undefined } : {}
}

export default async function PostPage({ params }: Props) {
  const { slug } = await params
  const { isEnabled: draft } = await draftMode()
  const post = await getPostBySlug(slug, draft)
  if (!post) notFound()
  const cover = post.cover && typeof post.cover === 'object' ? post.cover : null
  const date = post.publishedDate
    ? new Date(post.publishedDate).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' })
    : null

  return (
    <article>
      {draft && <LivePreviewListener />}
      <header className="bg-lilac-20">
        <div className="mx-auto max-w-3xl px-6 pt-16 pb-12 md:pt-24">
          <Link href="/news" className="text-[0.95rem] underline underline-offset-4">← All news &amp; stories</Link>
          <h1 className="mt-6 text-4xl md:text-[3rem]">{post.title}</h1>
          {date && <p className="mt-3 text-navy-80">{date}</p>}
        </div>
      </header>
      <div className="mx-auto max-w-3xl px-6 py-12 md:py-16">
        {post.contentNote && (
          <aside className="mb-10 rounded-[var(--radius-soft)] bg-lilac-40 p-5" aria-label="Content note">
            <p>Content note: {post.contentNote}</p>
            <p className="mt-1 text-[0.95rem] text-navy-80">Read at your own pace, and stop whenever you need to.</p>
          </aside>
        )}
        {cover?.url && (
          <Image
            src={cover.sizes?.hero?.url || cover.url}
            alt={cover.alt ?? ''}
            width={1600}
            height={900}
            className="mb-10 h-auto w-full rounded-[var(--radius-soft)]"
          />
        )}
        <RichTextView data={post.body} className="text-lg" />
      </div>
    </article>
  )
}
