import { posts } from "virtual:posts"
import { createFileRoute, Link, notFound } from "@tanstack/react-router"
import { Check, FileText, Sparkles } from "lucide-react"
import { Suspense, use, useEffect, useState } from "react"
import type { TocEntry } from "../../vite/content"
import type { PostMeta } from "../../vite/posts"
import { mdxComponents } from "../components/mdx"
import { Picture } from "../components/picture"
import { loadPostBody, preparePostBody } from "../lib/post-body"
import { formatDate, pageHead, SITE } from "../lib/site"

export const Route = createFileRoute("/blog/$slug")({
  loader: async ({ params, cause }) => {
    const position = posts.findIndex(({ slug }) => slug === params.slug)
    const post = posts[position]
    if (!post) throw notFound()
    await preparePostBody(post.slug, cause === "preload")
    return { post, newer: posts[position - 1], older: posts[position + 1] }
  },
  head: ({ loaderData }) => {
    if (!loaderData) return {}
    const { post } = loaderData
    return pageHead({
      path: `/blog/${post.slug}`,
      title: post.metaTitle ?? post.title,
      description: post.metaDescription ?? post.description,
      image: post.image,
      article: { published: post.date, modified: post.updated },
    })
  },
  component: PostPage,
})

function structuredData(post: PostMeta) {
  return JSON.stringify({
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.title,
    description: post.description,
    datePublished: post.date,
    dateModified: post.updated ?? post.date,
    image: SITE.url + post.image,
    url: `${SITE.url}/blog/${post.slug}`,
    author: { "@type": "Person", name: SITE.name, url: SITE.url },
  }).replaceAll("<", "\\u003c")
}

function MarkdownButtons({ slug }: { slug: string }) {
  const [copied, setCopied] = useState(false)

  async function copy() {
    const response = await fetch(`/blog/${slug}.md`)
    if (!response.ok) return
    await navigator.clipboard.writeText(await response.text())
    setCopied(true)
    setTimeout(() => setCopied(false), 1800)
  }

  const question = encodeURIComponent(
    `Read ${SITE.url}/blog/${slug}.md and help me with my questions about it.`,
  )
  return (
    <div className="flex flex-wrap gap-2">
      <button type="button" onClick={copy} className="button h-10! text-sm!">
        {copied ? <Check size={15} /> : <FileText size={15} />}
        {copied ? "Copied" : "Copy as Markdown"}
      </button>
      <a href={`https://claude.ai/new?q=${question}`} className="button h-10! text-sm!">
        <Sparkles size={15} />
        Ask Claude
      </a>
      <a href={`https://chatgpt.com/?q=${question}`} className="button h-10! text-sm!">
        Ask ChatGPT
      </a>
    </div>
  )
}

function Toc({ entries }: { entries: TocEntry[] }) {
  const [current, setCurrent] = useState(entries[0]?.id)

  useEffect(() => {
    const headings = entries
      .map(({ id }) => document.getElementById(id))
      .filter((heading) => heading !== null)
    function update() {
      const passed = headings.filter((heading) => heading.getBoundingClientRect().top < 160)
      setCurrent((passed.at(-1) ?? headings[0])?.id)
    }
    update()
    window.addEventListener("scroll", update, { passive: true })
    return () => window.removeEventListener("scroll", update)
  }, [entries])

  return (
    <nav
      aria-label="On this page"
      className="sticky top-28 max-h-[calc(100dvh-9rem)] overflow-y-auto"
    >
      <ul className="border-l">
        {entries.map((entry) => (
          <li key={entry.id}>
            <a
              href={`#${entry.id}`}
              aria-current={current === entry.id ? "true" : undefined}
              className={`-ml-px block border-transparent border-l-2 py-1.5 pr-2 text-[13.5px] text-soft leading-snug transition-colors hover:text-ink aria-[current]:border-hi aria-[current]:text-ink ${entry.depth === 3 ? "pl-7" : "pl-4"}`}
            >
              {entry.text}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  )
}

function Body({ slug }: { slug: string }) {
  const { default: Content, toc } = use(loadPostBody(slug))
  return (
    <div className="mt-12 grid justify-center gap-x-16 xl:grid-cols-[minmax(0,45rem)_15rem]">
      <article className="prose min-w-0 max-w-[45rem]">
        <Content components={mdxComponents} />
      </article>
      <aside className="hidden xl:block">{toc.length > 2 && <Toc entries={toc} />}</aside>
    </div>
  )
}

function Neighbour({ post, label }: { post: PostMeta | undefined; label: string }) {
  if (!post) return <span />
  return (
    <Link
      to="/blog/$slug"
      params={{ slug: post.slug }}
      className="rounded-3xl border bg-card p-6 transition-colors hover:border-hi"
    >
      <span className="text-soft text-sm">{label}</span>
      <span className="mt-1.5 block font-display text-2xl leading-snug tracking-tight">
        {post.shortTitle}
      </span>
    </Link>
  )
}

function PostPage() {
  const { post, newer, older } = Route.useLoaderData()
  return (
    <main data-page="ok" className="page pt-14 sm:pt-20">
      <script
        type="application/ld+json"
        // biome-ignore lint/security/noDangerouslySetInnerHtml: our own frontmatter, "<" escaped
        dangerouslySetInnerHTML={{ __html: structuredData(post) }}
      />
      <header className="mx-auto max-w-[64rem]">
        <p className="flex flex-wrap gap-x-4 text-soft">
          <span className="font-medium text-hi">{post.topic}</span>
          <time dateTime={post.date}>{formatDate(post.date)}</time>
          <span>{post.minutes} min read</span>
        </p>
        <h1 className="mt-5 text-[clamp(2.3rem,5.6vw,4.1rem)] leading-[1.07]">{post.title}</h1>
        <p className="mt-6 max-w-[46rem] text-lg text-soft leading-relaxed sm:text-xl sm:leading-relaxed">
          {post.description}
        </p>
        <div className="mt-8">
          <MarkdownButtons slug={post.slug} />
        </div>
        <Picture
          src={post.image}
          alt=""
          width={1520}
          loading="eager"
          fetchPriority="high"
          sizes="(min-width: 1080px) 1024px, 100vw"
          className="mt-10 aspect-[2/1] w-full rounded-3xl border bg-card object-cover"
        />
        {post.isOld && (
          <p className="mt-8 rounded-2xl border border-dashed px-5 py-4 text-[15px] text-soft">
            I wrote this in {post.date.slice(0, 4)}. The tools and APIs in it have probably changed
            since.
          </p>
        )}
      </header>
      <Suspense>
        <Body slug={post.slug} />
      </Suspense>
      <nav
        aria-label="More posts"
        className="mx-auto mt-20 grid max-w-[64rem] gap-4 sm:grid-cols-2"
      >
        <Neighbour post={newer} label="Newer post" />
        <Neighbour post={older} label="Older post" />
      </nav>
    </main>
  )
}
