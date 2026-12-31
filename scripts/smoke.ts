/** Checks a running build: `bun run smoke http://localhost:3000`. Exits with 1 when one is wrong. */
const base = process.argv[2] ?? "http://localhost:3000"
let failed = 0

async function check(path: string, expected: { status: number; cache?: string; to?: string }) {
  const response = await fetch(base + path, { redirect: "manual" })
  const actual = {
    status: response.status,
    cache: response.headers.get("cache-control"),
    to: response.headers.get("location"),
  }
  const isRight = Object.entries(expected).every(
    ([key, value]) => actual[key as keyof typeof actual] === value,
  )
  if (!isRight) failed++
  console.log(isRight ? "ok  " : "FAIL", path, isRight ? "" : JSON.stringify({ expected, actual }))
}

const page = { status: 200, cache: "private, no-cache" }
const html = await (await fetch(base)).text()
const script = /\/assets\/[^"]+\.js/.exec(html)?.[0] ?? "/no-script-on-the-page"

for (const path of ["/", "/blog", "/blog/why-next-js", "/projects", "/hardware", "/about"]) {
  await check(path, page)
}
await check("/sign-in", page)
await check("/blog/why-next-js.md", page)
await check(script, { status: 200, cache: "public, max-age=31536000, immutable" })
await check("/screenshots/viral.webp", { status: 200, cache: "public, max-age=604800" })
await check("/products/mouse.webp", { status: 200, cache: "public, max-age=604800" })
await check("/assets/gone.js", { status: 404, cache: "no-store" })
await check("/blog/no-such-post", { status: 404, cache: "no-store" })
await check("/blog/raycast-pro-review.md", { status: 404, cache: "no-store" })
await check("/en/blog/why-next-js", { status: 301, to: "/blog/why-next-js" })
await check("/en/pages/hardware", { status: 301, to: "/hardware" })
await check("/api/health", { status: 200 })
// Needs every setting and the database.
await check("/api/auth/get-session", { status: 200, cache: "no-store" })

process.exit(failed ? 1 : 0)

export {}
