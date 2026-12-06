import Link from 'next/link'
export const metadata = { title: 'Advent of Writing 2026', robots: { index: false, follow: false } }
export default function AdventPage() {
  return <main className="max-w-5xl mx-auto px-6 sm:px-12 md:px-16 lg:px-20 py-16 sm:py-24">
    <Link href="/blog/drafts" className="text-sm text-secondary">← Drafts</Link>
    <h1 className="font-serif text-[40px] sm:text-[48px] mt-6 mb-8">Advent of Writing 2026</h1>
    <p className="mb-10"><a href="https://www.topicsapp.net/advent-of-writing" target="_blank" rel="noopener noreferrer" className="text-primary underline underline-offset-4">Advent of Writing — daily topics and prompts ↗</a></p>
    <div className="divide-y divide-border border-y border-border">{Array.from({length:24},(_,i)=>i===0 ? <Link key={i} href="/blog/why-ai-wont-solve-writing" className="block py-4 hover:text-primary"><span className="font-mono text-xs text-secondary">December 1 · Published</span><h3 className="mt-1 text-xl">Why AI Won&apos;t Solve Writing</h3></Link> : i===1 ? <Link key={i} href="/blog/writing-with-charly-poly" className="block py-4 hover:text-primary"><span className="font-mono text-xs text-secondary">December 2 · Published</span><h3 className="mt-1 text-xl">Little writing about bigger writing</h3></Link> : i===5 ? <Link key={i} href="/blog/brainstorming-about-gifts" className="block py-4 hover:text-primary"><span className="font-mono text-xs text-secondary">December 6 · Published</span><h3 className="mt-1 text-xl">Brainstorming about gifts below $25</h3></Link> : i===7 ? <div key={i} className="py-4"><span className="font-mono text-xs text-secondary">December 8 · Draft</span><h3 className="mt-1 text-xl">One day, live from my job</h3><div className="mt-4 space-y-3 text-sm whitespace-pre-wrap">{`I wake up around 7AM. I drink water, supplements, coffee, and open laptop at home. I'm trying to do sport in morning, but it rarely works, because the urge to immediately start working is just too strong. I'm packing workout clothes to hit a gym later today then.

I work on few things at once. this morning it is

- Revising my ads performance, and next steps.
- Helping set up X stream ofr our community
- Reacting on slack fast

Today main goals

- Move with creators
- Move with ads
- Make sure stream is prepared
- Work on community engine

I need to quickly get ready for office now. That's the most difficult part usually becasue you need to disconnect from Slack in peak hours.`}</div></div> : i===2 ? <Link key={i} href="/blog/writing-an-encyclopedia" className="block py-4 hover:text-primary"><span className="font-mono text-xs text-secondary">December 3 · Published</span><h3 className="mt-1 text-xl">Writing an encyclopedia</h3></Link> : i===3 ? <div key={i} className="py-4"><span className="font-mono text-xs text-secondary">December 4 · Draft</span><h3 className="mt-1 text-xl">About building Topics - A reading and writing app</h3></div> : i===4 || i===8 ? <div key={i} className="py-4"><span className="font-mono text-xs text-secondary">December {i+1} · Planned</span><h3 className="mt-1 text-xl">{i===4 ? "Factory workstreams" : "I have to write for 30 minutes without a break and then publish whatever I wrote"}</h3></div> : i===6 ? <div key={i} className="py-4"><span className="font-mono text-xs text-secondary">December 7 · Planned</span><h3 className="mt-1 text-xl">How to pick your career</h3><ul className="mt-2 list-disc pl-5 text-sm text-secondary space-y-1"><li>Advice I came across: double down not just on what you love, but on what other people hate doing and find really difficult, and you don’t.</li><li>What feels easy to you might be unusually difficult for others.</li><li>Look for your comparative advantage, not just your passion.</li><li>For me: handling a lot of context and many things at the same time, multiple workstreams and a lot of pressure (ironically, I work better when there is more work).</li><li>Writing: fast, not great, and with enjoyment.</li><li>Memory.</li><li>Abstract thinking, understanding math, and simplifying it.</li><li>Maybe first choose a broader field, then find what people IN THAT AREA hate doing and how you can distinguish yourself within that area. Repeat this process.</li><li>Within tech: empathy for people (a lot of people have this, but not in tech).</li><li>Creativity.</li><li>Being a woman, lol.</li></ul></div> : i===23 ? <Link key={i} href="/blog/drafts/advent-2026/december-24" className="block py-4 hover:text-primary"><span className="font-mono text-xs text-secondary">December 24 · Draft</span><h3 className="mt-1 text-xl">About my boyfriend</h3></Link> : <div key={i} className="flex items-center justify-between py-4"><span>December {i+1}</span><span className="text-xs font-mono text-secondary">Not written yet</span></div>)}</div>
  </main>
}
