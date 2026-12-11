import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { getPayloadClient } from '@/lib/getPageData'
import type { Post } from '@/payload-types'

export const metadata: Metadata = { title: 'News & stories' }

const fmt = (d?: string | null) =>
  d ? new Date(d).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' }) : ''

export default async function NewsPage() {
  const payload = await getPayloadClient()
  const posts = (await payload.find({ collection: 'posts', sort: '-publishedDate', limit: 50, depth: 1 })).docs as Post[]
  return (
    <>
      <header className="bg-lilac-20">
        <div className="mx-auto max-w-6xl px-6 pt-16 pb-12 md:pt-24 md:pb-16">
          <h1 className="text-4xl md:text-[3.4rem]">News &amp; stories</h1>
          <p className="mt-4 max-w-2xl text-lg text-navy-80">Updates from our work, and stories shared with care and consent.</p>
        </div>
      </header>
      <section className="mx-auto max-w-6xl px-6 py-16 md:py-24">
        {posts.length === 0 ? (
          <p className="text-lg text-navy-80">There’s nothing here yet — please check back soon.</p>
        ) : (
          <ul className="grid gap-10 md:grid-cols-2 lg:grid-cols-3">
            {posts.map((p) => {
              const cover = p.cover && typeof p.cover === 'object' ? p.cover : null
              return (
                <li key={p.id}>
                  <article className="flex h-full flex-col">
                    {cover?.url && (
                      <Image
                        src={cover.sizes?.card?.url || cover.url}
                        alt={cover.alt ?? ''}
                        width={768}
                        height={480}
                        className="mb-4 aspect-[16/10] w-full rounded-[var(--radius-soft)] object-cover"
                      />
                    )}
                    <p className="text-sm text-navy-80">{fmt(p.publishedDate)}</p>
                    <h2 className="mt-1 text-2xl">
                      <Link href={`/news/${p.slug}`} className="hover:underline">{p.title}</Link>
                    </h2>
                    {p.contentNote && <p className="mt-2 text-sm text-navy-80">Content note: {p.contentNote}</p>}
                    {p.excerpt && <p className="mt-3 text-navy-80">{p.excerpt}</p>}
                  </article>
                </li>
              )
            })}
          </ul>
        )}
      </section>
    </>
  )
}
