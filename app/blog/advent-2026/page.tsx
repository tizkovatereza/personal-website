import Link from 'next/link'
export const metadata = { title: 'Advent of Writing 2026' }
export default function AdventPage() {
  return <main className="max-w-5xl mx-auto px-6 sm:px-12 md:px-16 lg:px-20 py-16 sm:py-24">
    <Link href="/blog" className="text-sm text-secondary">← Writing</Link>
    <h1 className="font-serif text-[40px] sm:text-[48px] mt-6 mb-8">Advent of Writing 2026</h1>
    <p className="mb-10"><a href="https://www.topicsapp.net/advent-of-writing" target="_blank" rel="noopener noreferrer" className="text-primary underline underline-offset-4">Advent of Writing — daily topics and prompts ↗</a></p>
    <div className="divide-y divide-border border-y border-border">
      <Link href="/blog/why-ai-wont-solve-writing" className="block py-4 hover:text-primary"><span className="font-mono text-xs text-secondary">December 1</span><h2 className="mt-1 text-xl">Why AI Won&apos;t Solve Writing</h2></Link>
      <Link href="/blog/writing-with-charly-poly" className="block py-4 hover:text-primary"><span className="font-mono text-xs text-secondary">December 2</span><h2 className="mt-1 text-xl">Little writing about bigger writing</h2></Link>
      <Link href="/blog/writing-an-encyclopedia" className="block py-4 hover:text-primary"><span className="font-mono text-xs text-secondary">December 3</span><h2 className="mt-1 text-xl">Writing an encyclopedia</h2></Link>
      {Array.from({length:21},(_,i)=>i===2 ? <Link key={i} href="/blog/brainstorming-about-gifts" className="block py-4 hover:text-primary"><span className="font-mono text-xs text-secondary">December 6</span><h2 className="mt-1 text-xl">Brainstorming about gifts below $25</h2></Link> : <div key={i} className="py-4 text-secondary">December {i+4}</div>)}
    </div>
  </main>
}
