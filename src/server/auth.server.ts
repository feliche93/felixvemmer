import { passkey } from "@better-auth/passkey"
import { betterAuth } from "better-auth"
import { drizzleAdapter } from "better-auth/adapters/drizzle"
import { magicLink } from "better-auth/plugins"
import { tanstackStartCookies } from "better-auth/tanstack-start"
import * as schema from "../../drizzle/schema"
import { generateAuthModelId } from "../lib/ids"
import { db } from "./db.server"
import { sendEmail } from "./email.server"
import { env } from "./env.server"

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
      // One server process, so its memory is enough. Each email costs money and lands somewhere.
      customRules: { "/sign-in/magic-link": { window: 600, max: 4 } },
    },
    user: { deleteUser: { enabled: true } },
    socialProviders: {
      google: { clientId: GOOGLE_CLIENT_ID, clientSecret: GOOGLE_CLIENT_SECRET },
    },
    plugins: [
      magicLink({
        sendMagicLink: async ({ email, url }) => {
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
