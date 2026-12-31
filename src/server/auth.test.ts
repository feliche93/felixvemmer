import { PGlite } from "@electric-sql/pglite"
import { eq } from "drizzle-orm"
import { drizzle } from "drizzle-orm/pglite"
import { migrate } from "drizzle-orm/pglite/migrator"
import { afterEach, expect, it, vi } from "vitest"
import * as schema from "../../drizzle/schema"
import { createAuth } from "./auth.server"

const BASE_URL = "https://site.example"
const settings = {
  DATABASE_URL: "postgres://unused",
  BETTER_AUTH_SECRET: "only-for-tests-0123456789-0123456789",
  BASE_URL,
  GOOGLE_CLIENT_ID: "x",
  GOOGLE_CLIENT_SECRET: "x",
  PLUNK_API_URL: "https://plunk.example",
  PLUNK_SECRET_KEY: "x",
}

afterEach(() => vi.unstubAllGlobals())

async function signedIn(email: string) {
  for (const [key, value] of Object.entries(settings)) vi.stubEnv(key, value)
  let mail = ""
  vi.stubGlobal("fetch", async (_url: URL, init: RequestInit) => {
    mail = String(init.body)
    return new Response("{}")
  })
  const db = drizzle(new PGlite(), { schema })
  await migrate(db, { migrationsFolder: "drizzle/migration" })
  const auth = createAuth(db, settings)
  const call = (path: string, init: RequestInit = {}) =>
    auth.handler(new Request(`${BASE_URL}/api/auth${path}`, init))

  await call("/sign-in/magic-link", {
    method: "POST",
    headers: { "content-type": "application/json", origin: BASE_URL },
    body: JSON.stringify({ email }),
  })
  const link = /href=\\"([^"\\]+)/.exec(mail)?.[1]?.replaceAll("&amp;", "&") ?? ""
  const answer = await auth.handler(new Request(link))
  const cookie = answer.headers
    .getSetCookie()
    .map((line) => line.split(";")[0])
    .join("; ")
  return { db, call, cookie }
}

it("lets only a proven email register a passkey, at both steps", async () => {
  const { db, call, cookie } = await signedIn("ada@example.com")
  const options = () => call("/passkey/generate-register-options", { headers: { cookie } })
  const verify = () =>
    call("/passkey/verify-registration", {
      method: "POST",
      headers: { cookie, "content-type": "application/json", origin: BASE_URL },
      body: JSON.stringify({ response: {} }),
    })
  expect((await options()).status).toBe(200)
  expect((await verify()).status).not.toBe(403)

  await db
    .update(schema.users)
    .set({ emailVerified: false })
    .where(eq(schema.users.email, "ada@example.com"))
  expect((await options()).status).toBe(403)
  expect((await verify()).status).toBe(403)
})
