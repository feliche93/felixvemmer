import { expect, it } from "vitest"
import type { PostMeta } from "../../vite/posts"
import { searchPosts } from "./search"

const post = (slug: string, title: string) =>
  ({ slug, title, shortTitle: title, topic: "Web" }) as PostMeta
const posts = [post("a", "Payments"), post("b", "Webhooks in depth")]
const index = [
  { slug: "a", text: "Test your webhooks before you ship payments." },
  { slug: "b", text: "Everything about them." },
]

it("puts title hits before text hits and shows where the text matched", () => {
  const hits = searchPosts(posts, index, "webhooks")
  expect(hits.map((hit) => hit.post.slug)).toEqual(["b", "a"])
  expect(hits[1]?.snippet).toContain("Test your webhooks")
})

it("needs every word", () => {
  expect(searchPosts(posts, index, "webhooks ship").map((hit) => hit.post.slug)).toEqual(["a"])
  expect(searchPosts(posts, index, "webhooks bananas")).toEqual([])
})

it("still finds titles while the texts are loading", () => {
  expect(searchPosts(posts, [], "payments").map((hit) => hit.post.slug)).toEqual(["a"])
})
