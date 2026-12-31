import { Link, useLocation } from "@tanstack/react-router"
import { Menu, Search, X } from "lucide-react"
import { useState } from "react"
import { ThemeButton } from "./theme"

export const PAGES = [
  { to: "/blog", label: "Writing" },
  { to: "/projects", label: "Projects" },
  { to: "/hardware", label: "Hardware" },
  { to: "/guestbook", label: "Guestbook" },
  { to: "/about", label: "About" },
] as const

function Avatar() {
  const isPost = useLocation({ select: ({ pathname }) => /^\/blog\/.+/.test(pathname) })
  return (
    <span className="relative grid size-10 shrink-0 place-items-center">
      <img
        src="/felix-96.webp"
        alt=""
        width={34}
        height={34}
        className="size-[34px] rounded-full bg-white"
      />
      {isPost && (
        <svg viewBox="0 0 40 40" className="absolute inset-0 -rotate-90" aria-hidden="true">
          <circle
            className="reading-ring"
            cx="20"
            cy="20"
            r="18.75"
            pathLength="100"
            fill="none"
            stroke="var(--hi)"
            strokeWidth="2.5"
          />
        </svg>
      )}
    </span>
  )
}

export function Nav({ onSearch }: { onSearch: () => void }) {
  const [open, setOpen] = useState(false)
  const close = () => setOpen(false)

  return (
    <header className="sticky top-3 z-40 px-3 sm:top-4 sm:px-6">
      <nav
        aria-label="Main"
        className="mx-auto max-w-[70rem] rounded-[28px] border bg-card/85 shadow-soft backdrop-blur-xl transition-colors duration-500"
      >
        <div className="flex h-14 items-center gap-1 pr-2 pl-1.5">
          <Link to="/" onClick={close} className="flex items-center gap-2 rounded-full pr-3 pl-1">
            <Avatar />
            <span className="font-semibold text-[15px]">Felix Vemmer</span>
          </Link>
          <div className="ml-auto hidden items-center md:flex">
            {PAGES.map((page) => (
              <Link
                key={page.to}
                to={page.to}
                className="rounded-full px-3.5 py-2 font-medium text-[14.5px] text-soft transition-colors hover:text-ink"
                activeProps={{ className: "text-ink!" }}
              >
                {page.label}
              </Link>
            ))}
          </div>
          <div className="ml-auto flex items-center md:ml-2">
            <button
              type="button"
              onClick={onSearch}
              aria-label="Search"
              className="flex h-9 items-center gap-2 rounded-full px-2.5 text-soft text-sm hover:text-ink md:border md:border-edge md:px-3"
            >
              <Search size={16} />
              <kbd className="hidden font-sans text-[12.5px] md:inline">⌘K</kbd>
            </button>
            <ThemeButton />
            <button
              type="button"
              onClick={() => setOpen(!open)}
              aria-label="Menu"
              aria-expanded={open}
              className="grid size-9 place-items-center rounded-full md:hidden"
            >
              {open ? <X size={19} /> : <Menu size={19} />}
            </button>
          </div>
        </div>
        {open && (
          <div className="grid gap-1 border-t p-2.5 md:hidden">
            {PAGES.map((page) => (
              <Link
                key={page.to}
                to={page.to}
                onClick={close}
                className="rounded-2xl px-3.5 py-3 font-display text-xl active:bg-bg"
              >
                {page.label}
              </Link>
            ))}
          </div>
        )}
      </nav>
    </header>
  )
}
