import { posts } from "virtual:posts"
import { createFileRoute } from "@tanstack/react-router"
import { projects } from "../data/projects"
import { SITE } from "../lib/site"

export const Route = createFileRoute("/llms.txt")({
  server: {
    handlers: {
      GET: () => {
        const text = [
          `# ${SITE.name}`,
          `> ${SITE.description}`,
          "## Projects",
          projects
            .map((project) => `- [${project.name}](${project.url}): ${project.text}`)
            .join("\n"),
          "## Posts",
          posts
            .map(
              (post) =>
                `- [${post.title}](${SITE.url}/blog/${post.slug}.md): ${post.description} (${post.date})`,
            )
            .join("\n"),
        ].join("\n\n")
        return new Response(`${text}\n`, {
          headers: { "content-type": "text/plain; charset=utf-8" },
        })
      },
    },
  },
})
