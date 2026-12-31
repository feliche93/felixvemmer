import tailwindcss from "@tailwindcss/vite"
import { tanstackStart } from "@tanstack/react-start/plugin/vite"
import viteReact from "@vitejs/plugin-react"
import type { NitroModule } from "nitro/types"
import { nitro } from "nitro/vite"
import { defineConfig } from "vite"
import { content } from "./vite/content"
import { readPosts } from "./vite/posts"
import { redirectRules } from "./vite/redirects"

const slugs = readPosts().map((post) => post.meta.slug)

/**
 * Written to files at build time. The server renders the rest: `/sign-in` depends on its query, and
 * `/api` and the server functions need the database.
 */
const PRERENDERED = [
  "/",
  "/blog",
  ...slugs.flatMap((slug) => [`/blog/${slug}`, `/blog/${slug}.md`]),
  "/projects",
  "/hardware",
  "/about",
  "/guestbook",
  "/account",
  "/impressum",
  "/privacy",
  "/feed.xml",
  "/sitemap.xml",
  "/robots.txt",
  "/llms.txt",
]

const SERVER_PACKAGES = ["pg"]
const serverEnvironment = {
  resolve: { external: SERVER_PACKAGES },
  optimizeDeps: { exclude: SERVER_PACKAGES },
}

/**
 * A page that crashes still answers with a document: the error page, or a page with a hole where
 * React gave up on a <Suspense> ("<!--$!-->"). Fail the build instead.
 */
function failOnBrokenPages(): NitroModule {
  return {
    name: "felix:fail-on-broken-pages",
    setup(nitro) {
      nitro.hooks.hook("prerender:generate", (route) => {
        const isPage = !/\.(md|xml|txt)$/.test(route.route)
        const isBroken = isPage
          ? !route.contents?.includes('data-page="ok"') || route.contents.includes("<!--$!-->")
          : !route.contents || /^\s*<!doctype html/i.test(route.contents)
        if (isBroken) route.error = new Error(`${route.route} did not render`)
      })
    },
  }
}

export default defineConfig(({ command }) => ({
  server: { port: 3220, strictPort: true },
  resolve: { tsconfigPaths: true },
  environments: { ssr: serverEnvironment, nitro: serverEnvironment },
  plugins: [
    content(),
    tailwindcss(),
    tanstackStart({
      router: { quoteStyle: "double", semicolons: false },
      // Start's own prerender step writes files that Nitro's server does not know about and never
      // serves. Nitro prerenders below instead.
      prerender: { enabled: false },
      sitemap: { enabled: false },
    }),
    viteReact(),
    nitro({
      preset: "node-server",
      plugins: ["./src/server/uncached-errors.ts"],
      modules: command === "build" ? [failOnBrokenPages()] : [],
      compressPublicAssets: { gzip: true, brotli: true },
      traceDeps: SERVER_PACKAGES,
      prerender:
        command === "build"
          ? { routes: PRERENDERED, crawlLinks: false, failOnError: true, concurrency: 1 }
          : undefined,
      routeRules: {
        "/**": {
          headers: {
            // Ask again every time (the ETag makes that cheap), so nobody keeps an old page whose
            // hashed files are gone. Private: answers can depend on who is signed in.
            "cache-control": "private, no-cache",
            "x-content-type-options": "nosniff",
            "referrer-policy": "strict-origin-when-cross-origin",
            "content-security-policy": "frame-ancestors 'none'; base-uri 'self'; object-src 'none'",
            "strict-transport-security": "max-age=31536000",
          },
        },
        "/api/**": { headers: { "cache-control": "no-store" } },
        "/_serverFn/**": { headers: { "cache-control": "no-store" } },
        "/assets/**": { headers: { "cache-control": "public, max-age=31536000, immutable" } },
        "/posts/**": { headers: { "cache-control": "public, max-age=604800" } },
        "/screenshots/**": { headers: { "cache-control": "public, max-age=604800" } },
        "/products/**": { headers: { "cache-control": "public, max-age=604800" } },
        ...redirectRules(slugs),
      },
    }),
  ],
}))
