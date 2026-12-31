import { posts } from "virtual:posts"
import { createFileRoute, Link } from "@tanstack/react-router"
import { ArrowRight } from "lucide-react"
import { useState } from "react"
import { Desk } from "../components/desk"
import { Hero } from "../components/hero"
import { PostList } from "../components/post-list"
import { onDesk } from "../data/hardware"
import { pageHead } from "../lib/site"

export const Route = createFileRoute("/")({
  head: () => pageHead({ path: "/" }),
  component: Home,
})

const LATEST = 7

function Home() {
  const [active, setActive] = useState<string | null>(null)
  const item = onDesk.find(({ id }) => id === active)
  return (
    <main data-page="ok">
      <Hero />
      <section className="page mt-24 sm:mt-32">
        <div className="mb-5 flex items-baseline justify-between gap-6">
          <h2 className="text-4xl sm:text-5xl">Writing</h2>
          <Link to="/blog" className="link shrink-0">
            All {posts.length} posts
          </Link>
        </div>
        <PostList posts={posts.slice(0, LATEST)} />
      </section>
      <section className="page mt-24 sm:mt-32">
        <div className="flex flex-wrap items-end justify-between gap-x-10 gap-y-4">
          <h2 className="text-4xl sm:text-5xl">My desk</h2>
          <p className="min-h-12 w-full text-soft sm:min-h-6 sm:w-auto">
            {item ? `${item.name}: ${item.what}` : "Point at something to see what it is."}
          </p>
        </div>
        <div className="mt-8">
          <Desk active={active} onPick={setActive} />
        </div>
        <Link to="/hardware" className="button mt-8">
          See all my hardware
          <ArrowRight size={17} />
        </Link>
      </section>
    </main>
  )
}
