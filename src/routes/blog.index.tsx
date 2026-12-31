import { posts } from "virtual:posts"
import { createFileRoute } from "@tanstack/react-router"
import { useState } from "react"
import { PostList } from "../components/post-list"
import { pageHead } from "../lib/site"

export const Route = createFileRoute("/blog/")({
  head: () =>
    pageHead({
      path: "/blog",
      title: "Writing",
      description: "Posts by Felix Vemmer on web development, AI, SaaS and the tools he uses.",
    }),
  component: Blog,
})

const topics = [...new Set(posts.map((post) => post.topic))].sort()

function Blog() {
  const [topic, setTopic] = useState<string | null>(null)
  const shown = topic ? posts.filter((post) => post.topic === topic) : posts
  const years = Map.groupBy(shown, (post) => post.date.slice(0, 4))

  return (
    <main data-page="ok" className="page pt-16 sm:pt-24">
      <h1 className="text-6xl sm:text-8xl">Writing</h1>
      {/* biome-ignore lint/a11y/useSemanticElements: a fieldset would bring its own box */}
      <div className="mt-9 flex flex-wrap gap-2" role="group" aria-label="Topic">
        {[null, ...topics].map((name) => (
          <button
            key={name ?? "all"}
            type="button"
            aria-pressed={topic === name}
            onClick={() => setTopic(name)}
            className="h-10 rounded-full border border-edge px-4 font-medium text-[14.5px] transition-colors hover:border-hi aria-pressed:border-fill aria-pressed:bg-fill aria-pressed:text-white"
          >
            {name ?? "All"}
          </button>
        ))}
      </div>
      {[...years].map(([year, group]) => (
        <section key={year} className="mt-14 grid gap-x-10 gap-y-2 md:grid-cols-[9rem_1fr]">
          <h2 className="pt-5 text-3xl text-soft">{year}</h2>
          <PostList posts={group} />
        </section>
      ))}
    </main>
  )
}
