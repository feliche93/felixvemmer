import { join, resolve } from "node:path"
import mdx from "@mdx-js/rollup"
import rehypeShiki from "@shikijs/rehype"
import { valueToEstree } from "estree-util-value-to-estree"
import rehypeSlug from "rehype-slug"
import remarkFrontmatter from "remark-frontmatter"
import remarkGfm from "remark-gfm"
import sharp from "sharp"
import type { Plugin } from "vite"
import { readPosts } from "./posts"

type Node = {
  type: string
  name?: string
  tagName?: string
  value?: string
  url?: string
  alt?: string
  children?: Node[]
  properties?: Record<string, unknown>
  attributes?: { type: string; name: string; value: unknown }[]
  data?: unknown
}

export type TocEntry = { id: string; text: string; depth: number }

async function walk(node: Node, visit: (node: Node) => Promise<void> | void) {
  await visit(node)
  for (const child of node.children ?? []) await walk(child, visit)
}

/** Writes the real size onto every local picture, so the text does not jump while it loads. */
function remarkImageSize() {
  return (tree: Node) =>
    walk(tree, async (node) => {
      if (node.type === "image") {
        node.type = "mdxJsxFlowElement"
        node.name = "Image"
        node.attributes = [
          { type: "mdxJsxAttribute", name: "src", value: node.url },
          { type: "mdxJsxAttribute", name: "alt", value: node.alt ?? "" },
        ]
        node.children = []
      }
      if (node.name !== "Image" || !node.attributes) return
      const src = node.attributes.find((attribute) => attribute.name === "src")?.value
      if (typeof src !== "string" || !src.startsWith("/")) return
      const { width, height, pageHeight } = await sharp(join("public", src)).metadata()
      node.attributes = [
        ...node.attributes.filter(({ name }) => name !== "width" && name !== "height"),
        { type: "mdxJsxAttribute", name: "width", value: String(width) },
        { type: "mdxJsxAttribute", name: "height", value: String(pageHeight ?? height) },
      ]
    })
}

function textOf(node: Node): string {
  return node.value ?? (node.children ?? []).map(textOf).join("")
}

/** Adds `export const toc = [...]` to the compiled post. Runs after rehype-slug. */
function rehypeToc() {
  return async (tree: Node) => {
    const toc: TocEntry[] = []
    await walk(tree, (node) => {
      if (node.tagName !== "h2" && node.tagName !== "h3") return
      toc.push({
        id: String(node.properties?.id),
        text: textOf(node).trim(),
        depth: Number(node.tagName[1]),
      })
    })
    tree.children?.unshift({
      type: "mdxjsEsm",
      value: "",
      data: {
        estree: {
          type: "Program",
          sourceType: "module",
          body: [
            {
              type: "ExportNamedDeclaration",
              specifiers: [],
              attributes: [],
              declaration: {
                type: "VariableDeclaration",
                kind: "const",
                declarations: [
                  {
                    type: "VariableDeclarator",
                    id: { type: "Identifier", name: "toc" },
                    init: valueToEstree(toc),
                  },
                ],
              },
            },
          ],
        },
      },
    })
  }
}

const VIRTUAL: Record<string, () => string> = {
  "virtual:posts": () =>
    `export const posts = ${JSON.stringify(readPosts().map((post) => post.meta))}`,
  "virtual:post-bodies": () => {
    const entries = readPosts().map(({ meta }) => {
      const file = resolve("content/blog", `${meta.slug}.mdx`)
      return `${JSON.stringify(meta.slug)}: () => import(${JSON.stringify(file)})`
    })
    return `export const bodies = { ${entries.join(", ")} }`
  },
  "virtual:post-sources": () => {
    const entries = readPosts().map(({ meta, markdown }) => [meta.slug, markdown])
    return `export const sources = ${JSON.stringify(Object.fromEntries(entries))}`
  },
  "virtual:search-index": () => {
    const entries = readPosts().map(({ meta, text }) => ({ slug: meta.slug, text }))
    return `export const searchIndex = ${JSON.stringify(entries)}`
  },
}

function virtualPosts(): Plugin {
  return {
    name: "felix:posts",
    resolveId: (id) => (id in VIRTUAL ? `\0${id}` : null),
    load: (id) => VIRTUAL[id.slice(1)]?.() ?? null,
    configureServer(server) {
      server.watcher.on("all", (_event, file) => {
        if (!file.includes("content/blog")) return
        for (const environment of Object.values(server.environments)) {
          for (const id of Object.keys(VIRTUAL)) {
            const module = environment.moduleGraph.getModuleById(`\0${id}`)
            if (module) environment.moduleGraph.invalidateModule(module)
          }
        }
      })
    },
  }
}

export function content(): Plugin[] {
  return [
    virtualPosts(),
    {
      enforce: "pre",
      ...(mdx({
        remarkPlugins: [remarkFrontmatter, remarkGfm, remarkImageSize],
        rehypePlugins: [
          rehypeSlug,
          rehypeToc,
          [
            rehypeShiki,
            {
              themes: { light: "github-light", dark: "vesper" },
              defaultColor: false,
              fallbackLanguage: "text",
              addLanguageClass: true,
            },
          ],
        ],
      }) as Plugin),
    },
  ]
}
