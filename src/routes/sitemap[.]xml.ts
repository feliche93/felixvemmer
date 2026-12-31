import { posts } from "virtual:posts"
import { createFileRoute } from "@tanstack/react-router"
import { SITE } from "../lib/site"

const PAGES = ["", "/blog", "/projects", "/hardware", "/about", "/guestbook"]

export const Route = createFileRoute("/sitemap.xml")({
  server: {
    handlers: {
      GET: () => {
        const urls = [
          ...PAGES.map((path) => `<url><loc>${SITE.url}${path}</loc></url>`),
          ...posts.map(
            (post) =>
              `<url><loc>${SITE.url}/blog/${post.slug}</loc><lastmod>${post.updated ?? post.date}</lastmod></url>`,
          ),
        ]
        return new Response(
          `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${urls.join("")}</urlset>`,
          { headers: { "content-type": "application/xml; charset=utf-8" } },
        )
      },
    },
  },
})
