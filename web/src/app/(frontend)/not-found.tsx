import Link from 'next/link'
import { WaterLines } from '@/components/motifs/WaterLines'

export default function NotFound() {
  return (
    <section className="bg-lilac-20">
      <div className="mx-auto max-w-3xl px-6 py-24 text-center">
        <h1 className="text-4xl md:text-5xl">We couldn’t find that page</h1>
        <WaterLines className="mx-auto mt-6 w-24 text-navy/40" />
        <p className="mt-6 text-lg text-navy-80">
          It may have moved. You are still in the right place — and you can always reach a person.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Link href="/" className="inline-flex min-h-11 items-center rounded-full bg-navy px-6 py-3 font-semibold text-white">
            Go to the home page
          </Link>
          <Link href="/get-support" className="inline-flex min-h-11 items-center rounded-full border border-navy px-6 py-3 font-semibold">
            Get support
          </Link>
        </div>
      </div>
    </section>
  )
}
