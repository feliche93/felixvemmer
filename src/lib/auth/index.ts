import { passkey } from "@better-auth/passkey"
import { betterAuth } from "better-auth"
import { drizzleAdapter } from "better-auth/adapters/drizzle"
import { nextCookies } from "better-auth/next-js"
import { magicLink } from "better-auth/plugins"
import * as schema from "@/drizzle/schema/auth/schema"
import { env } from "@/server"
import { db } from "../db"
import { sendEmail } from "../email"
import { generateAuthModelId } from "./ids"

const baseURL = process.env.NEXT_PUBLIC_BASE_URL || "http://localhost:3000"
const baseUrlHostname = (() => {
  try {
    return new URL(baseURL).hostname
  } catch {
    return "localhost"
  }
})()

export const auth = betterAuth({
  appName: "Felix Vemmer",
  baseURL,
  secret: env.BETTER_AUTH_SECRET,
  trustedOrigins: [baseURL],
  database: drizzleAdapter(db, {
    provider: "pg",
    usePlural: true,
    schema,
  }),
  advanced: {
    database: {
      generateId: ({ model }) => generateAuthModelId(model),
    },
  },
  user: {
    additionalFields: {
      clerkExternalId: {
        type: "string",
        required: false,
        unique: true,
        input: false,
      },
    },
  },
  socialProviders: {
    google: {
      clientId: env.GOOGLE_CLIENT_ID,
      clientSecret: env.GOOGLE_CLIENT_SECRET,
    },
  },
  plugins: [
    magicLink({
      sendMagicLink: async ({ email, url }) => {
        await sendEmail({
          to: email,
          subject: "Your sign-in link",
          html: `<p>Use this secure link to continue:</p><p><a href="${url}">${url}</a></p>`,
        })
      },
    }),
    passkey({
      rpID: baseUrlHostname,
      origin: baseURL,
    }),
    nextCookies(),
  ],
})

export type TAuth = typeof auth
