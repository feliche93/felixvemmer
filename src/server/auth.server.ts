import { passkey } from "@better-auth/passkey"
import { betterAuth } from "better-auth"
import { drizzleAdapter } from "better-auth/adapters/drizzle"
import { APIError, createAuthMiddleware, getSessionFromCtx } from "better-auth/api"
import { magicLink } from "better-auth/plugins"
import { tanstackStartCookies } from "better-auth/tanstack-start"
import * as schema from "../../drizzle/schema"
import { generateAuthModelId } from "../lib/ids"
import { type Database, db } from "./db.server"
import { sendEmail } from "./email.server"
import { env, type Settings } from "./env.server"
import { createLimiter, inboxOf } from "./limiter.server"

const HOUR_MS = 60 * 60 * 1000
/**
 * Better Auth limits by IP address, which an attacker can change. This protects the inbox of the
 * person whose email someone else types in.
 */
const emailsPerInbox = createLimiter({ max: 4, windowMs: HOUR_MS })
/** An emergency stop, far above real use: a low number would let anyone switch off sign-in. */
const emailsInTotal = createLimiter({ max: 200, windowMs: HOUR_MS })

const PASSKEY_REGISTRATION = ["/passkey/generate-register-options", "/passkey/verify-registration"]

export function createAuth(database: Database, settings: Settings) {
  const { BASE_URL, BETTER_AUTH_SECRET, GOOGLE_CLIENT_ID, GOOGLE_CLIENT_SECRET } = settings
  return betterAuth({
    appName: "Felix Vemmer",
    baseURL: BASE_URL,
    secret: BETTER_AUTH_SECRET,
    trustedOrigins: [BASE_URL],
    database: drizzleAdapter(database, { provider: "pg", usePlural: true, schema }),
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
    hooks: {
      // A passkey outlives the moment an email is proven, unlike sessions and linked accounts. So
      // nobody may add one to an address that is not proven yet: it could be someone else's.
      before: createAuthMiddleware(async (context) => {
        if (!PASSKEY_REGISTRATION.includes(context.path)) return
        const session = await getSessionFromCtx(context)
        if (!session?.user.emailVerified) {
          throw new APIError("FORBIDDEN", { code: "EMAIL_NOT_VERIFIED" })
        }
      }),
    },
    socialProviders: {
      google: { clientId: GOOGLE_CLIENT_ID, clientSecret: GOOGLE_CLIENT_SECRET },
    },
    plugins: [
      magicLink({
        sendMagicLink: async ({ email, url }) => {
          const giveBackInbox = emailsPerInbox.take(inboxOf(email))
          if (!giveBackInbox) throw new APIError("TOO_MANY_REQUESTS")
          const giveBackTotal = emailsInTotal.take("all")
          if (!giveBackTotal) {
            giveBackInbox()
            throw new APIError("TOO_MANY_REQUESTS")
          }
          try {
            await sendEmail({
              to: email,
              subject: "Sign in to felixvemmer.com",
              html: `<p>Open this link to sign in:</p><p><a href="${url}">${url}</a></p><p>It works once and for 5 minutes. If you didn't ask for it, ignore this email.</p>`,
            })
          } catch (error) {
            // After a timeout the email may still arrive, so that turn stays used.
            if (!(error instanceof Error && error.name === "TimeoutError")) {
              giveBackInbox()
              giveBackTotal()
            }
            throw error
          }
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
  cached ??= createAuth(db(), env())
  return cached
}
