import { describe, expect, it } from "vitest"
import { parsePost, readPosts } from "./posts"
import { redirectRules } from "./redirects"
import { toMarkdown } from "./to-markdown"

const SOURCE = `---
title: 'A title'
shortTitle: 'Short'
description: 'About it'
date: '2024-01-15'
topic: 'AI'
image: '/posts/a/cover.webp'
published: true
---
Hello [world](https://example.com).

\`\`\`ts
const secret = "<Image src='/not-a-picture.webp' />"
\`\`\`
`

describe("parsePost", () => {
  it("leaves code out of the search text and links as their words", () => {
    expect(parsePost("a", SOURCE).text).toBe("Hello world.")
  })

  it("marks a post as old after 18 months, counted from its last update", () => {
    expect(parsePost("a", SOURCE, new Date("2025-01-15")).meta.isOld).toBe(false)
    expect(parsePost("a", SOURCE, new Date("2026-01-15")).meta.isOld).toBe(true)
    const updated = SOURCE.replace("topic:", "updated: '2025-12-01'\ntopic:")
    expect(parsePost("a", updated, new Date("2026-01-15")).meta.isOld).toBe(false)
  })

  it("names the post when its frontmatter is wrong", () => {
    expect(() => parsePost("broken", SOURCE.replace("'AI'", "'Cooking'"))).toThrow(/^broken: /)
  })
})

describe("toMarkdown", () => {
  it("replaces components in prose and leaves code alone", () => {
    const markdown = toMarkdown(
      '<Callout title="x" icon={<Icons.clock />}>\n\nRead **this**.\n\n</Callout>\n\n<Image\n  src="/a.webp"\n  alt="A"\n/>\n\n```tsx\n<Image src="/b.webp" />\n```',
    )
    expect(markdown).toBe(
      'Read **this**.\n\n![A](https://felixvemmer.com/a.webp)\n\n```tsx\n<Image src="/b.webp" />\n```',
    )
  })
})

describe("toMarkdown attributes", () => {
  it("keeps apostrophes, values on their own line and worded callout titles", () => {
    expect(toMarkdown(`<YouTubeEmbed id="a1" title="What's next" />`)).toBe(
      "[What's next](https://www.youtube.com/watch?v=a1)",
    )
    expect(toMarkdown(`<Image\n  src={\n    '/a.webp'\n  }\n  alt="A"\n/>`)).toBe(
      "![A](https://felixvemmer.com/a.webp)",
    )
    expect(toMarkdown('<Callout title="Good to know">\nText\n</Callout>')).toBe(
      "**Good to know**\n\nText",
    )
  })
})

describe("the posts in content/blog", () => {
  const posts = readPosts()

  it("are sorted newest first and hold no component that Markdown readers would trip over", () => {
    const dates = posts.map((post) => post.meta.date)
    expect(dates).toEqual(dates.toSorted().toReversed())
    for (const { meta, markdown } of posts) {
      const prose = markdown.replace(/^\s*```[\s\S]*?^\s*```/gm, "").replace(/`[^`\n]*`/g, "")
      expect(prose, meta.slug).not.toMatch(/<\/?[A-Z][A-Za-z.]*[\s/>]/)
      expect(prose, `${meta.slug} has a link without an address`).not.toContain("]()")
    }
  })

  it("leave drafts out", () => {
    const slugs = posts.map((post) => post.meta.slug)
    expect(slugs).not.toContain("raycast-pro-review")
    expect(slugs).not.toContain("insights-from-a-german-it-freelancer")
  })
})

describe("redirectRules", () => {
  it("sends the addresses of the old site to their page, never to another redirect", () => {
    const rules = redirectRules(["why-next-js"])
    expect(rules["/en/blog/why-next-js"]?.redirect).toEqual({
      to: "/blog/why-next-js",
      status: 301,
    })
    expect(rules["/de/blog/warum-next-js"]?.redirect.to).toBe("/blog/why-next-js")
    for (const { redirect } of Object.values(rules)) expect(rules).not.toHaveProperty([redirect.to])
  })
})
