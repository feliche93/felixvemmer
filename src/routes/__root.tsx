import interUrl from "@fontsource-variable/inter/files/inter-latin-wght-normal.woff2?url"
import outfitUrl from "@fontsource-variable/outfit/files/outfit-latin-wght-normal.woff2?url"
import { createRootRoute, HeadContent, Outlet, Scripts } from "@tanstack/react-router"
import { type ReactNode, useEffect, useState } from "react"
import { CommandMenu } from "../components/command-menu"
import { Footer } from "../components/footer"
import { Nav } from "../components/nav"
import { THEME_SCRIPT } from "../components/theme"
import css from "../styles/app.css?url"

const RYBBIT_SITE_ID = import.meta.env.VITE_RYBBIT_SITE_ID

export const Route = createRootRoute({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
    ],
    links: [
      ...[outfitUrl, interUrl].map((href) => ({
        rel: "preload",
        as: "font",
        type: "font/woff2",
        crossOrigin: "anonymous" as const,
        href,
      })),
      { rel: "stylesheet", href: css },
      { rel: "icon", href: "/favicon.svg", type: "image/svg+xml" },
      { rel: "apple-touch-icon", href: "/apple-touch-icon.png" },
      { rel: "alternate", type: "application/rss+xml", title: "Felix Vemmer", href: "/feed.xml" },
    ],
    scripts: RYBBIT_SITE_ID
      ? [
          {
            src: "https://analytics.felixvemmer.com/api/script.js",
            "data-site-id": RYBBIT_SITE_ID,
            defer: true,
          },
        ]
      : [],
  }),
  shellComponent: Document,
  component: Layout,
})

function Document({ children }: { children: ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <HeadContent />
        {/* biome-ignore lint/security/noDangerouslySetInnerHtml: our own constant */}
        <script dangerouslySetInnerHTML={{ __html: THEME_SCRIPT }} />
      </head>
      <body>
        {children}
        <Scripts />
      </body>
    </html>
  )
}

const RELOADED_KEY = "reloaded-at"
const RELOAD_PAUSE_MS = 60_000

/** A tab that was open during a deploy asks for files that are gone. Load the new version, once. */
function useReloadAfterDeploy() {
  useEffect(() => {
    function reload() {
      try {
        const last = Number(sessionStorage.getItem(RELOADED_KEY))
        if (Date.now() - last < RELOAD_PAUSE_MS) return
        sessionStorage.setItem(RELOADED_KEY, String(Date.now()))
      } catch {
        return
      }
      window.location.reload()
    }
    window.addEventListener("vite:preloadError", reload)
    return () => window.removeEventListener("vite:preloadError", reload)
  }, [])
}

function Layout() {
  const [searching, setSearching] = useState(false)
  useReloadAfterDeploy()

  useEffect(() => {
    function onKeyDown(event: KeyboardEvent) {
      if (event.key.toLowerCase() !== "k" || !(event.metaKey || event.ctrlKey)) return
      event.preventDefault()
      setSearching((open) => !open)
    }
    window.addEventListener("keydown", onKeyDown)
    return () => window.removeEventListener("keydown", onKeyDown)
  }, [])

  return (
    <>
      <Nav onSearch={() => setSearching(true)} />
      <Outlet />
      <Footer />
      <CommandMenu open={searching} onClose={() => setSearching(false)} />
    </>
  )
}
