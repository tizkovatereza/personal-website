import { Metadata } from "next"
import { getWritingPosts } from "@/lib/writing-posts"
import { BlogList } from "@/components/blog-list"
import { SubscribeForm } from "@/components/subscribe-form"

export const metadata: Metadata = {
  title: "Writing | Tereza Tizkova",
  description: "Writing about AI, growth, startups, and life",
  openGraph: {
    title: 'Writing',
    description: 'Writing about AI, growth, startups, and life',
    images: [{ url: 'https://www.terezatizkova.com/api/og?title=Writing&subtitle=AI%2C%20growth%2C%20startups%2C%20and%20life', width: 1200, height: 630 }],
  },
  twitter: {
    card: 'summary_large_image',
    images: ['https://www.terezatizkova.com/api/og?title=Writing&subtitle=AI%2C%20growth%2C%20startups%2C%20and%20life'],
  },
}

export const revalidate = 3600

export default async function BlogPage() {
  const posts = await getWritingPosts()
  return (
    <div className="min-h-screen max-w-5xl mx-auto px-6 sm:px-12 md:px-16 lg:px-20 py-16 sm:py-24">
      <header className="mb-9 space-y-5">
        <div>
          <h1 className="font-serif font-normal text-[40px] sm:text-[48px] md:text-[56px] tracking-[-0.02em] text-foreground mb-6">Writing</h1>
          <p className="font-light text-[15px] sm:text-[17px] text-secondary leading-[1.8] max-w-2xl">
            Roast my writing. I would be grateful for any constructive criticism, debate, or ideas you have about writing in general. Always want to{" "}
            <a href="mailto:tereza.tizkova@gmail.com" className="text-primary underline decoration-primary/40 underline-offset-4 hover:decoration-primary">
              connect
            </a>{" "}
            with fellow writers.
          </p>
        </div>
        <aside aria-label="Writing subscriptions" className="flex flex-wrap items-center gap-x-5 gap-y-3">
          <SubscribeForm variant="button" layout="horizontal" />
          <a
            href="https://terezatizkova.substack.com/"
            target="_blank"
            rel="noopener noreferrer"
            className="font-mono text-xs text-secondary underline decoration-border underline-offset-4 hover:text-foreground"
          >
            Substack archive
          </a>
          <a href="/blog/advent-2026" className="font-mono text-xs text-secondary underline underline-offset-4 hover:text-foreground">Advent of Writing 2026</a>
          <a href="/blog/drafts" className="font-mono text-xs text-secondary underline underline-offset-4 hover:text-foreground">Drafts</a>
        </aside>
      </header>
      <BlogList posts={posts} />
    </div>
  )
}
