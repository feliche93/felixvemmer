import type { PostMeta, SearchEntry } from "../../vite/posts"

const BEFORE = 40
const LENGTH = 120

function snippetAround(text: string, position: number) {
  const start = Math.max(0, position - BEFORE)
  const cut = text.slice(start, start + LENGTH).trim()
  return `${start > 0 ? "…" : ""}${cut}…`
}

/**
 * Posts that contain every word of the query. Hits in the title come first, then newest first.
 * Without a query: all posts. `index` holds the post texts and may still be loading (empty).
 */
export function searchPosts(posts: PostMeta[], index: SearchEntry[], query: string) {
  const words = query.toLowerCase().split(/\s+/).filter(Boolean)
  const [first] = words
  if (!first) return posts.map((post) => ({ post, snippet: undefined }))

  const texts = new Map(index.map((entry) => [entry.slug, entry.text]))
  return posts
    .map((post) => {
      const title = `${post.title} ${post.shortTitle} ${post.topic}`.toLowerCase()
      const text = texts.get(post.slug) ?? ""
      const lower = text.toLowerCase()
      if (!words.every((word) => title.includes(word) || lower.includes(word))) return null
      const inTitle = words.every((word) => title.includes(word))
      const position = lower.indexOf(first)
      return {
        post,
        inTitle,
        snippet: !inTitle && position >= 0 ? snippetAround(text, position) : undefined,
      }
    })
    .filter((hit) => hit !== null)
    .sort((a, b) => Number(b.inTitle) - Number(a.inTitle))
}
