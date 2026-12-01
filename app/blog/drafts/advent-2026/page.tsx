import Link from 'next/link'
export const metadata = { title: 'Advent of Writing 2026', robots: { index: false, follow: false } }
export default function AdventPage() {
  return <main className="max-w-5xl mx-auto px-6 sm:px-12 md:px-16 lg:px-20 py-16 sm:py-24">
    <Link href="/blog/drafts" className="text-sm text-secondary">← Drafts</Link>
    <h1 className="font-serif text-[40px] sm:text-[48px] mt-6 mb-8">Advent of Writing 2026</h1>
    <p className="mb-10"><a href="https://www.topicsapp.net/advent-of-writing" target="_blank" rel="noopener noreferrer" className="text-primary underline underline-offset-4">Advent of Writing — daily topics and prompts ↗</a></p>
    <div className="divide-y divide-border border-y border-border">{Array.from({length:24},(_,i)=>i===0 ? <Link key={i} href="/blog/why-ai-wont-solve-writing" className="block py-4 hover:text-primary"><span className="font-mono text-xs text-secondary">December 1 · Published</span><h3 className="mt-1 text-xl">Why AI Won&apos;t Solve Writing</h3></Link> : i===1 || i===2 ? <div key={i} className="py-4"><span className="font-mono text-xs text-secondary">December {i+1} · Planned</span><h3 className="mt-1 text-xl">{i===1 ? "I have to write for 30 minutes without a break and then publish whatever I wrote" : "Factory workstreams"}</h3></div> : i===23 ? <Link key={i} href="/blog/drafts/advent-2026/december-24" className="block py-4 hover:text-primary"><span className="font-mono text-xs text-secondary">December 24 · Draft</span><h3 className="mt-1 text-xl">About my boyfriend</h3></Link> : <div key={i} className="flex items-center justify-between py-4"><span>December {i+1}</span><span className="text-xs font-mono text-secondary">Not written yet</span></div>)}</div>
  </main>
}
