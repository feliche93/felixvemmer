import { posts } from "virtual:posts"
import { useNavigate } from "@tanstack/react-router"
import { FileText, Mail, Search, SunMoon } from "lucide-react"
import { type KeyboardEvent, useEffect, useId, useMemo, useRef, useState } from "react"
import type { SearchEntry } from "../../vite/posts"
import { searchPosts } from "../lib/search"
import { SITE } from "../lib/site"
import { PAGES } from "./nav"
import { toggleTheme } from "./theme"

type Item = { id: string; label: string; hint?: string; icon: typeof FileText; run: () => void }

export function CommandMenu({ open, onClose }: { open: boolean; onClose: () => void }) {
  const navigate = useNavigate()
  const dialog = useRef<HTMLDialogElement>(null)
  const listId = useId()
  const [query, setQuery] = useState("")
  const [active, setActive] = useState(0)
  const [index, setIndex] = useState<SearchEntry[]>([])

  useEffect(() => {
    const element = dialog.current
    if (!element) return
    if (open && !element.open) {
      element.showModal()
      // The text of all posts: only downloaded once someone searches.
      import("virtual:search-index").then((module) => setIndex(module.searchIndex))
    }
    if (!open && element.open) element.close()
  }, [open])

  const items = useMemo<Item[]>(() => {
    const words = query.trim().toLowerCase()
    const pages: Item[] = PAGES.map((page) => ({
      id: page.to,
      label: page.label,
      hint: "Page",
      icon: Search,
      run: () => navigate({ to: page.to }),
    }))
    const actions: Item[] = [
      { id: "theme", label: "Switch light and dark", icon: SunMoon, run: toggleTheme },
      {
        id: "email",
        label: "Write me an email",
        hint: SITE.email,
        icon: Mail,
        run: () => {
          window.location.href = `mailto:${SITE.email}`
        },
      },
    ]
    const found: Item[] = searchPosts(posts, index, query)
      .slice(0, 8)
      .map(({ post, snippet }) => ({
        id: post.slug,
        label: post.shortTitle,
        hint: snippet ?? post.topic,
        icon: FileText,
        run: () => navigate({ to: "/blog/$slug", params: { slug: post.slug } }),
      }))
    const matches = (item: Item) => item.label.toLowerCase().includes(words)
    return [...pages.filter(matches), ...found, ...actions.filter(matches)]
  }, [query, index, navigate])

  const selected = Math.min(active, items.length - 1)

  function choose(item: Item | undefined) {
    if (!item) return
    onClose()
    item.run()
  }

  function onKeyDown(event: KeyboardEvent) {
    const step = { ArrowDown: 1, ArrowUp: -1 }[event.key]
    if (step && items.length > 0) {
      event.preventDefault()
      const next = (selected + step + items.length) % items.length
      setActive(next)
      document.getElementById(`${listId}-${next}`)?.scrollIntoView({ block: "nearest" })
    }
    if (event.key === "Enter" && !event.nativeEvent.isComposing) {
      event.preventDefault()
      choose(items[selected])
    }
  }

  return (
    // biome-ignore lint/a11y/useKeyWithClickEvents: Escape closes a <dialog> by itself
    <dialog
      ref={dialog}
      aria-label="Search"
      onClose={() => {
        setQuery("")
        setActive(0)
        onClose()
      }}
      onClick={(event) => event.target === dialog.current && onClose()}
      className="mx-auto mt-[12dvh] w-[min(38rem,calc(100vw-1.5rem))] overflow-hidden rounded-3xl border bg-card text-ink shadow-soft backdrop:bg-black/45 backdrop:backdrop-blur-sm"
    >
      <div className="flex items-center gap-3 border-b px-5">
        <Search size={18} className="shrink-0 text-soft" />
        <input
          autoFocus
          role="combobox"
          aria-expanded="true"
          aria-controls={listId}
          aria-activedescendant={items.length ? `${listId}-${selected}` : undefined}
          aria-label="Search posts and pages"
          placeholder="Search posts and pages"
          value={query}
          onChange={(event) => {
            setQuery(event.target.value)
            setActive(0)
          }}
          onKeyDown={onKeyDown}
          className="h-15 w-full bg-transparent text-[17px] outline-none placeholder:text-soft"
        />
      </div>
      <div id={listId} role="listbox" className="max-h-[52dvh] overflow-y-auto p-2">
        {items.length === 0 && (
          <p className="px-3 py-8 text-center text-soft">No post mentions that yet.</p>
        )}
        {items.map((item, position) => (
          // biome-ignore lint/a11y/useKeyWithClickEvents: the input handles the keyboard
          <div
            key={item.id}
            id={`${listId}-${position}`}
            role="option"
            tabIndex={-1}
            aria-selected={position === selected}
            onClick={() => choose(item)}
            onPointerMove={() => setActive(position)}
            className="flex cursor-pointer items-center gap-3 rounded-2xl px-3 py-2.5 aria-selected:bg-hi/12"
          >
            <item.icon size={16} className="shrink-0 text-soft" />
            <span className="min-w-0">
              <span className="block truncate font-medium text-[15px]">{item.label}</span>
              {item.hint && (
                <span className="block truncate text-[13px] text-soft">{item.hint}</span>
              )}
            </span>
          </div>
        ))}
      </div>
    </dialog>
  )
}
