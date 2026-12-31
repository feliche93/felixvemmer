import { Link } from "@tanstack/react-router"
import { type PointerEvent, useRef, useState } from "react"
import type { PostMeta } from "../../vite/posts"

const COVER_WIDTH = 256
/** Keeps the cover clear of the titles on the left and the topics on the right. */
const COVER_FROM_RIGHT = COVER_WIDTH + 90

/** Rows of posts. With a mouse, the cover of the row under the pointer floats over the row. */
export function PostList({ posts }: { posts: PostMeta[] }) {
  const preview = useRef<HTMLDivElement>(null)
  const [cover, setCover] = useState<string | null>(null)

  function follow(event: PointerEvent<HTMLElement>) {
    if (event.pointerType !== "mouse" || !preview.current) return
    const { right } = event.currentTarget.getBoundingClientRect()
    preview.current.style.translate = `${right - COVER_FROM_RIGHT}px ${event.clientY - 80}px`
  }

  return (
    <div onPointerMove={follow} onPointerLeave={() => setCover(null)}>
      <ul>
        {posts.map((post) => (
          <li key={post.slug} className="border-t first:border-t-0">
            <Link
              to="/blog/$slug"
              params={{ slug: post.slug }}
              onPointerEnter={(event) => event.pointerType === "mouse" && setCover(post.image)}
              className="group grid grid-cols-[1fr_auto] items-baseline gap-x-6 py-5"
            >
              <span className="font-display text-[1.3rem] leading-snug tracking-tight transition-[translate,color] duration-300 group-hover:translate-x-1.5 group-hover:text-hi sm:text-[1.55rem]">
                {post.shortTitle}
              </span>
              <span className="text-soft text-sm">{post.topic}</span>
            </Link>
          </li>
        ))}
      </ul>
      <div
        ref={preview}
        aria-hidden="true"
        className="pointer-events-none fixed top-0 left-0 z-30 hidden w-64 lg:block"
      >
        {cover && (
          <img
            key={cover}
            src={cover.replace(/\.webp$/, "-760.webp")}
            onError={(event) => {
              if (!event.currentTarget.src.endsWith(encodeURI(cover)))
                event.currentTarget.src = cover
            }}
            alt=""
            className="rise aspect-[16/10] w-full rounded-2xl border bg-card object-cover shadow-soft"
          />
        )}
      </div>
    </div>
  )
}
