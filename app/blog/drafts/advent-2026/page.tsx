import Link from 'next/link'
export const metadata = { title: 'Advent of Writing 2026', robots: { index: false, follow: false } }
export default function AdventPage() {
  return <main className="max-w-5xl mx-auto px-6 sm:px-12 md:px-16 lg:px-20 py-16 sm:py-24">
    <Link href="/blog/drafts" className="text-sm text-secondary">← Drafts</Link>
    <h1 className="font-serif text-[40px] sm:text-[48px] mt-6 mb-8">Advent of Writing 2026</h1>
    <h2 className="font-serif text-2xl mb-3">Topics</h2>
    <p className="mb-10"><a href="https://www.topicsapp.net/advent-of-writing" target="_blank" rel="noopener noreferrer" className="text-primary underline underline-offset-4">Advent of Writing — daily topics and prompts ↗</a></p>
    <h2 className="font-serif text-2xl mb-4">My entries</h2>
    <div className="divide-y divide-border border-y border-border">{Array.from({length:24},(_,i)=><div key={i} className="flex items-center justify-between py-4"><span>December {i+1}</span><span className="text-xs font-mono text-secondary">Not written yet</span></div>)}</div>
  </main>
}
