import { posts } from "virtual:posts"
import { createFileRoute } from "@tanstack/react-router"
import { SITE } from "../lib/site"

function xml(text: string) {
  return text.replace(/[<>&"']/g, (character) => `&#${character.charCodeAt(0)};`)
}

export const Route = createFileRoute("/feed.xml")({
  server: {
    handlers: {
      GET: () => {
        const items = posts.map((post) => {
          const url = `${SITE.url}/blog/${post.slug}`
          return `<item><title>${xml(post.title)}</title><link>${url}</link><guid>${url}</guid><pubDate>${new Date(post.date).toUTCString()}</pubDate><category>${post.topic}</category><description>${xml(post.description)}</description></item>`
        })
        return new Response(
          `<?xml version="1.0" encoding="UTF-8"?>\n<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom"><channel><title>${SITE.name}</title><link>${SITE.url}</link><atom:link href="${SITE.url}/feed.xml" rel="self" type="application/rss+xml"/><description>${xml(SITE.description)}</description><language>en</language>${items.join("")}</channel></rss>`,
          { headers: { "content-type": "application/rss+xml; charset=utf-8" } },
        )
      },
    },
  },
})
