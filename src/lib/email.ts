import { env } from "@/server"

const REQUEST_TIMEOUT_MS = 15_000
const FROM = { name: "Felix Vemmer", email: "noreply@mail.felixvemmer.com" }

interface SendEmailInput {
  to: string
  subject: string
  html: string
}

/**
 * Sends one email through our own Plunk (Amazon SES). Throws when Plunk does not accept it.
 * `templating: false` keeps Plunk from filling in `{{...}}` in the finished HTML.
 */
export async function sendEmail({ to, subject, html }: SendEmailInput) {
  const response = await fetch(new URL("/v1/send", env.PLUNK_API_URL), {
    method: "POST",
    headers: {
      authorization: `Bearer ${env.PLUNK_SECRET_KEY}`,
      "content-type": "application/json",
    },
    body: JSON.stringify({ to, subject, body: html, from: FROM, templating: false }),
    signal: AbortSignal.timeout(REQUEST_TIMEOUT_MS),
  })

  if (!response.ok) {
    const details = await response.text().catch(() => "")
    throw new Error(`Plunk answered ${response.status}: ${details.slice(0, 300)}`)
  }
}
