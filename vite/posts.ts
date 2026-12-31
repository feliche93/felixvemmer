import { existsSync, readdirSync, readFileSync } from "node:fs"
import { join } from "node:path"
import { parse } from "yaml"
import { z } from "zod"
import { toMarkdown } from "./to-markdown"

export const TOPICS = ["AI", "Web", "SaaS", "Tools", "Data", "Career"] as const

const Frontmatter = z.object({
  title: z.string(),
  /** Used in lists, where a full title would wrap. */
  shortTitle: z.string(),
  description: z.string(),
  metaTitle: z.string().optional(),
  metaDescription: z.string().optional(),
  date: z.iso.date(),
  updated: z.iso.date().optional(),
  topic: z.enum(TOPICS),
  image: z.string().startsWith("/"),
  published: z.boolean(),
  featured: z.boolean().default(false),
})

export type PostMeta = Omit<z.infer<typeof Frontmatter>, "published"> & {
  slug: string
  minutes: number
  /** Older than 18 months when the site was built: the post page says so. */
  isOld: boolean
}

export type SearchEntry = { slug: string; text: string }

const DIRECTORY = "content/blog"
const WORDS_PER_MINUTE = 220
const OLD_AFTER_MS = 18 * 30 * 24 * 60 * 60 * 1000

function withoutCode(markdown: string) {
  return markdown.replace(/^\s*```[\s\S]*?^\s*```/gm, "")
}

export function parsePost(slug: string, source: string, now = new Date()) {
  const match = /^---\n([\s\S]*?)\n---\n([\s\S]*)$/.exec(source)
  if (!match?.[1] || match[2] === undefined) throw new Error(`${slug}: no frontmatter`)
  const result = Frontmatter.safeParse(parse(match[1]))
  if (!result.success) throw new Error(`${slug}: ${z.prettifyError(result.error)}`)

  const { published, ...frontmatter } = result.data
  const markdown = toMarkdown(match[2])
  const text = withoutCode(markdown)
    .replace(/!?\[([^\]]*)\]\([^)]*\)/g, "$1")
    .replace(/[#>*_`|]/g, "")
    .replace(/\s+/g, " ")
    .trim()
  const meta: PostMeta = {
    ...frontmatter,
    slug,
    minutes: Math.max(1, Math.round(text.split(" ").length / WORDS_PER_MINUTE)),
    isOld: now.getTime() - Date.parse(frontmatter.updated ?? frontmatter.date) > OLD_AFTER_MS,
  }
  return { published, meta, markdown, text }
}

/** Every published post, newest first. Drafts never reach the build, not even as a lazy chunk. */
export function readPosts(root = process.cwd()) {
  const posts = readdirSync(join(root, DIRECTORY))
    .filter((file) => file.endsWith(".mdx"))
    .map((file) => parsePost(file.slice(0, -4), readFileSync(join(root, DIRECTORY, file), "utf8")))
    .filter((post) => post.published)
    .sort((a, b) => b.meta.date.localeCompare(a.meta.date))
  for (const { meta } of posts) {
    const small = join(root, "public", meta.image.replace(/\.webp$/, "-760.webp"))
    if (!existsSync(small)) {
      throw new Error(
        `${meta.slug}: the cover needs to be wider than 760 px. Then run "bun run images"`,
      )
    }
  }
  return posts
}
