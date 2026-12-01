import Link from 'next/link'
export const metadata = { title: "Why AI Won't Solve Writing", robots: { index: false, follow: false } }
export default function DecemberOne() {
  return <main className="max-w-5xl mx-auto px-6 sm:px-12 md:px-16 lg:px-20 py-16 sm:py-24">
    <Link href="/blog/drafts/advent-2026" className="text-sm text-secondary">← Advent of Writing 2026</Link>
    <p className="mt-8 font-mono text-xs text-secondary">December 1, 2026 · Draft</p>
    <h1 className="font-serif text-[40px] sm:text-[48px] mt-4 mb-8">Why AI Won&apos;t Solve Writing</h1>
    <div className="max-w-2xl space-y-5 text-[17px] leading-[1.8]">
      <p>This text starts my Advent of Writing challenge of 2026. And it&apos;s right on theme because it&apos;s about my belief that AI can never solve writing.</p>
      <p>To understand why, first let&apos;s start with what I mean by <em>solve</em>.</p>
      <p>By solve, I mean AI writing so well that humans will be able to replace their own writing with AI writing, and we, as humans, will consume it with the same joy, the same trust, and the same excitement as we would human writing.</p>
      <p>I know, just looking at what is going on around us in the world — AI proving mathematical hypotheses, AI being used to attack very robust cybersecurity systems — surely it must be able to solve something as simple as writing, no?</p>
    </div>
  </main>
}
