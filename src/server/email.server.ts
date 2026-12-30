import { env } from "./env.server"

const TIMEOUT_MS = 15_000
const FROM = { name: "Felix Vemmer", email: "noreply@mail.felixvemmer.com" }

/** Sends one email through our own Plunk (Amazon SES). Throws when Plunk does not accept it. */
export async function sendEmail(input: { to: string; subject: string; html: string }) {
  const response = await fetch(new URL("/v1/send", env().PLUNK_API_URL), {
    method: "POST",
    headers: {
      authorization: `Bearer ${env().PLUNK_SECRET_KEY}`,
      "content-type": "application/json",
    },
    // `templating: false` keeps Plunk from filling in {{...}} in the finished HTML.
    body: JSON.stringify({
      to: input.to,
      subject: input.subject,
      body: input.html,
      from: FROM,
      templating: false,
    }),
    signal: AbortSignal.timeout(TIMEOUT_MS),
  })
  if (!response.ok) {
    const details = await response.text().catch(() => "")
    throw new Error(`Plunk answered ${response.status}: ${details.slice(0, 300)}`)
  }
}
