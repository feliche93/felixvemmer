const SITE = "https://felixvemmer.com"

function attribute(tag: string, name: string) {
  return new RegExp(`\\b${name}=\\{?["']([^"']*)["']`).exec(tag)?.[1] ?? ""
}

function absolute(url: string) {
  return url.startsWith("/") ? SITE + url : url
}

function replaceComponents(prose: string) {
  return prose
    .replace(/\{\/\*[\s\S]*?\*\/\}/g, "")
    .replace(/<Image\b[\s\S]*?\/>/g, (tag) => {
      return `![${attribute(tag, "alt")}](${absolute(attribute(tag, "src"))})`
    })
    .replace(/<Tweet\b[\s\S]*?\/>/g, (tag) => {
      return `[Post on X](https://x.com/i/status/${attribute(tag, "id")})`
    })
    .replace(/<YouTubeEmbed\b[\s\S]*?\/>/g, (tag) => {
      const title = attribute(tag, "title") || "Video on YouTube"
      return `[${title}](https://www.youtube.com/watch?v=${attribute(tag, "id")})`
    })
    .replace(/<RelatedPostCard\b[\s\S]*?\/>/g, (tag) => {
      const slug = attribute(tag, "slug")
      return `[Related: ${slug}](${SITE}/blog/${slug})`
    })
    .replace(/<LinkButton\b[\s\S]*?\/>/g, (tag) => {
      return `[${attribute(tag, "label")}](${absolute(attribute(tag, "href"))})`
    })
    .replace(/<Iframe\b[\s\S]*?\/>/g, (tag) => attribute(tag, "src"))
    .replace(/<ProductCard\b[\s\S]*?\n\/>/g, (tag) => /name:\s*["'](.*?)["'],/.exec(tag)?.[1] ?? "")
    .replace(/<Callout\b(?:[^>{]|\{(?:[^{}]|\{[^{}]*\})*\})*>/g, "")
    .replace(/<\/Callout>/g, "")
    .replace(/\n{3,}/g, "\n\n")
}

/** MDX to plain Markdown for `/blog/<slug>.md`, search and reading time. Code blocks stay as is. */
export function toMarkdown(mdx: string) {
  return mdx
    .split(/(^[ \t]*```[\s\S]*?^[ \t]*```[ \t]*$)/m)
    .map((part, index) => (index % 2 ? part : replaceComponents(part)))
    .join("")
    .trim()
}
