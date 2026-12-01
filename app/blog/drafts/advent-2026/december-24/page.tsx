import Link from 'next/link'
export const dynamic = 'force-dynamic'
export const metadata = { title: 'About my boyfriend', robots: { index: false, follow: false } }
export default function DecemberTwentyFour() {
  const body = process.env.ADVENT_DECEMBER_24_DRAFT
  return <main className="max-w-5xl mx-auto px-6 sm:px-12 md:px-16 lg:px-20 py-16 sm:py-24">
    <Link href="/blog/drafts/advent-2026" className="text-sm text-secondary">← Advent of Writing 2026</Link>
    <p className="mt-8 font-mono text-xs text-secondary">December 24, 2026 · Draft</p>
    <h1 className="font-serif text-[40px] sm:text-[48px] mt-4 mb-8">About my boyfriend</h1>
    <div className="max-w-2xl space-y-5 text-[17px] leading-[1.8]">
      {body ? body.split('\n\n').map((paragraph, i) => <p key={i}>{paragraph}</p>) : <p>Draft unavailable.</p>}
    </div>
  </main>
}
