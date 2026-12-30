import { sources } from "virtual:post-sources"
import { posts } from "virtual:posts"
import { createFileRoute, notFound } from "@tanstack/react-router"
import { SITE } from "../lib/site"

export const Route = createFileRoute("/blog/{$slug}.md")({
  server: {
    handlers: {
      GET: ({ params }) => {
        const post = posts.find(({ slug }) => slug === params.slug)
        if (!post) throw notFound()
        const head = `# ${post.title}\n\n${post.description}\n\nBy Felix Vemmer, ${post.date}. ${SITE.url}/blog/${post.slug}\n\n`
        return new Response(head + sources[post.slug], {
          headers: { "content-type": "text/markdown; charset=utf-8" },
        })
      },
    },
  },
})
