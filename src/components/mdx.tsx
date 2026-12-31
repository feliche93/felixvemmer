import { posts } from "virtual:posts"
import { Link } from "@tanstack/react-router"
import { ArrowUpRight, Check, Copy, Play } from "lucide-react"
import { type ComponentProps, type ReactNode, useRef, useState } from "react"
import { Picture } from "./picture"

function MdxImage({ src, alt, width, height }: ComponentProps<typeof Picture>) {
  return (
    <Picture
      src={src}
      alt={alt}
      width={width}
      height={height}
      className="h-auto w-full rounded-2xl border bg-card"
    />
  )
}

const CALLOUT = {
  default: "border-hi/35 bg-hi/8",
  info: "border-hi/35 bg-hi/8",
  positive: "border-emerald-500/35 bg-emerald-500/10",
  destructive: "border-amber-500/45 bg-amber-500/12",
}

function Callout({
  title,
  variant = "default",
  children,
}: {
  title?: string
  variant?: string
  children?: ReactNode
}) {
  // Old posts use a lone emoji as the title.
  const isEmoji = title !== undefined && !/[\p{L}\p{N}]{2}/u.test(title)
  const look = CALLOUT[variant as keyof typeof CALLOUT] ?? CALLOUT.default
  return (
    <aside className={`rounded-2xl border px-5 py-4 ${look} ${isEmoji ? "flex gap-3.5" : ""}`}>
      {title && (
        <p className={isEmoji ? "text-xl leading-7" : "mb-1.5 font-semibold"} aria-hidden={isEmoji}>
          {title}
        </p>
      )}
      <div className="min-w-0 [&>*+*]:mt-3">{children}</div>
    </aside>
  )
}

function Pre(props: ComponentProps<"pre">) {
  const pre = useRef<HTMLPreElement>(null)
  const [copied, setCopied] = useState(false)

  async function copy() {
    await navigator.clipboard.writeText(pre.current?.innerText ?? "")
    setCopied(true)
    setTimeout(() => setCopied(false), 1600)
  }

  return (
    <div className="group relative overflow-hidden rounded-2xl border bg-(--code)">
      <pre ref={pre} {...props} />
      <button
        type="button"
        onClick={copy}
        aria-label={copied ? "Copied" : "Copy code"}
        className="absolute top-2.5 right-2.5 grid size-9 place-items-center rounded-xl border bg-card text-soft opacity-0 transition-opacity hover:text-ink focus-visible:opacity-100 group-hover:opacity-100 pointer-coarse:opacity-100"
      >
        {copied ? <Check size={16} /> : <Copy size={16} />}
      </button>
    </div>
  )
}

const CARD =
  "group flex items-center justify-between gap-4 rounded-2xl border bg-card px-5 py-4 transition-colors hover:border-hi"

function Arrow() {
  return <ArrowUpRight size={18} className="shrink-0 text-soft group-hover:text-hi" />
}

function LinkButton({ label, href }: { label: string; href: string }) {
  return (
    <a href={href} className={CARD}>
      <span className="font-medium">{label}</span>
      <Arrow />
    </a>
  )
}

function RelatedPostCard({ slug }: { slug: string }) {
  const post = posts.find((candidate) => candidate.slug === slug)
  if (!post) throw new Error(`RelatedPostCard: there is no published post "${slug}"`)
  return (
    <Link to="/blog/$slug" params={{ slug }} className={CARD}>
      <span>
        <span className="block text-soft text-sm">Related post</span>
        <span className="font-display text-xl tracking-tight">{post.shortTitle}</span>
      </span>
      <Arrow />
    </Link>
  )
}

function Tweet({ id }: { id: string }) {
  return (
    <a href={`https://x.com/i/status/${id}`} className={CARD}>
      <span className="font-medium">See the post on X</span>
      <Arrow />
    </a>
  )
}

/** Nothing is loaded from YouTube before a click. */
function YouTubeEmbed({ id, title, params }: { id: string; title?: string; params?: string }) {
  const [playing, setPlaying] = useState(false)
  const name = title ?? "Video"
  if (playing) {
    return (
      <iframe
        src={`https://www.youtube-nocookie.com/embed/${id}?autoplay=1${params ? `&${params}` : ""}`}
        title={name}
        allow="autoplay; encrypted-media; picture-in-picture"
        allowFullScreen
        className="aspect-video w-full rounded-2xl"
      />
    )
  }
  return (
    <button
      type="button"
      onClick={() => setPlaying(true)}
      className="group grid aspect-video w-full place-items-center rounded-2xl border bg-card p-6 transition-colors hover:border-hi"
    >
      <span className="grid justify-items-center gap-4 text-center">
        <span className="grid size-16 place-items-center rounded-full bg-fill text-white transition-[scale] group-hover:scale-105">
          <Play size={24} fill="currentColor" />
        </span>
        <span className="font-display text-xl tracking-tight">{name}</span>
        <span className="text-soft text-sm">Plays from YouTube</span>
      </span>
    </button>
  )
}

function Iframe({ src }: { src: string }) {
  return (
    <a href={src} className={CARD}>
      <span className="font-medium">Watch the recording</span>
      <Arrow />
    </a>
  )
}

function ProductCard({ product }: { product: { name: string; href: string } }) {
  return <LinkButton label={product.name} href={product.href} />
}

function Table(props: ComponentProps<"table">) {
  return (
    <div className="overflow-x-auto">
      <table {...props} />
    </div>
  )
}

const NoIcon = () => null

export const mdxComponents = {
  Image: MdxImage,
  Callout,
  LinkButton,
  RelatedPostCard,
  Tweet,
  YouTubeEmbed,
  Iframe,
  ProductCard,
  // Old posts hand their callouts an icon; the look comes from `variant` now.
  Icons: { alertTriangle: NoIcon, clock: NoIcon, lightBulb: NoIcon, partyPopper: NoIcon },
  pre: Pre,
  table: Table,
}
