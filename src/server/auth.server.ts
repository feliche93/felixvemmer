import { passkey } from "@better-auth/passkey"
import { betterAuth } from "better-auth"
import { drizzleAdapter } from "better-auth/adapters/drizzle"
import { APIError } from "better-auth/api"
import { magicLink } from "better-auth/plugins"
import { tanstackStartCookies } from "better-auth/tanstack-start"
import * as schema from "../../drizzle/schema"
import { generateAuthModelId } from "../lib/ids"
import { db } from "./db.server"
import { sendEmail } from "./email.server"
import { env } from "./env.server"
import { createLimiter } from "./limiter.server"

const HOUR_MS = 60 * 60 * 1000
/**
 * Better Auth limits by address, which an attacker can change. These two protect the inbox of the
 * person whose email someone else types in, and our reputation as a sender.
 */
const emailsPerInbox = createLimiter({ max: 4, windowMs: HOUR_MS })
const emailsInTotal = createLimiter({ max: 60, windowMs: HOUR_MS })

function createAuth() {
  const { BASE_URL, BETTER_AUTH_SECRET, GOOGLE_CLIENT_ID, GOOGLE_CLIENT_SECRET } = env()
  return betterAuth({
    appName: "Felix Vemmer",
    baseURL: BASE_URL,
    secret: BETTER_AUTH_SECRET,
    trustedOrigins: [BASE_URL],
    database: drizzleAdapter(db(), { provider: "pg", usePlural: true, schema }),
    advanced: {
      database: { generateId: ({ model }) => generateAuthModelId(model) },
      // The site sits behind Cloudflare: every other address header is a proxy's.
      ipAddress: { ipAddressHeaders: ["cf-connecting-ip"] },
    },
    rateLimit: {
      // One server process, so its memory is enough.
      customRules: { "/sign-in/magic-link": { window: 600, max: 4 } },
    },
    user: { deleteUser: { enabled: true } },
    socialProviders: {
      google: { clientId: GOOGLE_CLIENT_ID, clientSecret: GOOGLE_CLIENT_SECRET },
    },
    plugins: [
      magicLink({
        sendMagicLink: async ({ email, url }) => {
          if (!emailsPerInbox.allow(email.toLowerCase()) || !emailsInTotal.allow("all")) {
            throw new APIError("TOO_MANY_REQUESTS")
          }
          await sendEmail({
            to: email,
            subject: "Sign in to felixvemmer.com",
            html: `<p>Open this link to sign in:</p><p><a href="${url}">${url}</a></p><p>It works once and for 5 minutes. If you didn't ask for it, ignore this email.</p>`,
          })
        },
      }),
      passkey({ rpID: new URL(BASE_URL).hostname, rpName: "Felix Vemmer", origin: BASE_URL }),
      // Has to be the last plugin.
      tanstackStartCookies(),
    ],
  })
}

let cached: ReturnType<typeof createAuth> | undefined

export function auth() {
  cached ??= createAuth()
  return cached
}
