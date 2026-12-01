import Link from 'next/link'
import { blogPosts } from '@/lib/blog-posts'
export const metadata = { title: 'Drafts', robots: { index: false, follow: false } }
export default function DraftsPage() {
  const drafts = blogPosts.filter(p => p.url.startsWith('/blog/riemann-hypothesis'))
  return <main className="max-w-5xl mx-auto px-6 sm:px-12 md:px-16 lg:px-20 py-16 sm:py-24">
    <Link href="/blog" className="text-sm text-secondary">← Writing</Link>
    <h1 className="font-serif text-[40px] sm:text-[48px] mt-6 mb-8">Drafts</h1>
    <div className="divide-y divide-border border-y border-border">
      {drafts.map(p => <Link key={p.url} href={p.url} className="block py-5 hover:text-primary"><h2 className="text-xl">{p.title}</h2><p className="text-sm text-secondary mt-2">{p.subtitle}</p></Link>)}
      <Link href="/blog/drafts/advent-2026" className="block py-5 hover:text-primary"><h2 className="text-xl">Advent of Writing 2026</h2><p className="text-sm text-secondary mt-2">Topics and daily entries · December 1–24</p></Link>
    </div>
  </main>
}
