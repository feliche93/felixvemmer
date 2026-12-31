import { z } from "zod"

const schema = z.object({
  DATABASE_URL: z.url(),
  BETTER_AUTH_SECRET: z.string().min(16),
  /** Where the site runs. Only set it when that is not https://felixvemmer.com. */
  BASE_URL: z
    .url()
    .default("https://felixvemmer.com")
    .transform((url) => new URL(url).origin),
  GOOGLE_CLIENT_ID: z.string().min(1),
  GOOGLE_CLIENT_SECRET: z.string().min(1),
  PLUNK_API_URL: z.url().default("https://plunk-api.felixvemmer.com"),
  PLUNK_SECRET_KEY: z.string().min(1),
})

export type Settings = z.infer<typeof schema>

let cached: Settings | undefined

/** Read on first use, so the build and the prerendered pages need no secrets. */
export function env() {
  cached ??= schema.parse(process.env)
  return cached
}
