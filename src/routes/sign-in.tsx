import { createFileRoute } from "@tanstack/react-router"
import { type FormEvent, useState } from "react"
import { authClient } from "../lib/auth-client"
import { pageHead } from "../lib/site"

/** Where someone may go after signing in. Anything else in the address is ignored. */
const DESTINATIONS = ["/account", "/guestbook"] as const

export const Route = createFileRoute("/sign-in")({
  validateSearch: (search): { next?: (typeof DESTINATIONS)[number]; error?: string } => ({
    next: DESTINATIONS.find((path) => path === search.next),
    error: typeof search.error === "string" ? search.error : undefined,
  }),
  head: () => pageHead({ path: "/sign-in", title: "Sign in", noindex: true }),
  component: SignIn,
})

const FAILED = "That didn't work. Try again, or use another way to sign in."
const TOO_MANY = "Too many tries in a short time. Wait a while, then try again."
const LINK_USED = "The sign-in link has expired or was already used. Ask for a new one."
const LINK_ERRORS = ["INVALID_TOKEN", "EXPIRED_TOKEN", "ATTEMPTS_EXCEEDED"]

function SignIn() {
  const { next = "/account", error } = Route.useSearch()
  const retry = `/sign-in?next=${encodeURIComponent(next)}`
  const [email, setEmail] = useState("")
  const [state, setState] = useState<"idle" | "busy" | "sent">("idle")
  const [problem, setProblem] = useState(
    error ? (LINK_ERRORS.includes(error) ? LINK_USED : FAILED) : null,
  )

  async function run(
    action: () => Promise<{ error?: { status?: number } | null } | undefined>,
    after: () => void,
  ) {
    setState("busy")
    setProblem(null)
    try {
      const result = await action()
      if (!result?.error) return after()
      setProblem(result.error.status === 429 ? TOO_MANY : FAILED)
    } catch {
      setProblem(FAILED)
    }
    setState("idle")
  }

  function sendLink(event: FormEvent) {
    event.preventDefault()
    run(
      () => authClient.signIn.magicLink({ email, callbackURL: next, errorCallbackURL: retry }),
      () => setState("sent"),
    )
  }

  if (state === "sent") {
    return (
      <main data-page="ok" className="page max-w-lg! pt-24">
        <h1 className="text-5xl">Check your email</h1>
        <p className="mt-5 text-lg text-soft leading-relaxed">
          A sign-in link is on its way to {email}. It works once and for 5 minutes.
        </p>
        <button type="button" className="button mt-7" onClick={() => setState("idle")}>
          Use another address
        </button>
      </main>
    )
  }

  return (
    <main data-page="ok" className="page max-w-lg! pt-24">
      <h1 className="text-5xl sm:text-6xl">Sign in</h1>
      <p className="mt-4 text-lg text-soft">New here? The same buttons create your account.</p>
      {problem && (
        <p role="alert" className="mt-6 rounded-2xl border border-hi/40 bg-hi/8 px-4 py-3">
          {problem}
        </p>
      )}
      <div className="mt-8 grid gap-2.5">
        <button
          type="button"
          className="button h-12!"
          disabled={state === "busy"}
          onClick={() =>
            run(
              () =>
                authClient.signIn.social({
                  provider: "google",
                  callbackURL: next,
                  errorCallbackURL: retry,
                }),
              // The browser is on its way to Google. The buttons must work after "Back".
              () => setState("idle"),
            )
          }
        >
          Continue with Google
        </button>
        <button
          type="button"
          className="button h-12!"
          disabled={state === "busy"}
          onClick={() =>
            run(
              () => authClient.signIn.passkey(),
              () => window.location.assign(next),
            )
          }
        >
          Use a passkey
        </button>
      </div>
      <form onSubmit={sendLink} className="mt-8 grid gap-2.5 border-t pt-8">
        <label className="grid gap-1.5 text-soft text-sm">
          Or get a sign-in link by email
          <input
            type="email"
            autoComplete="email"
            className="field text-ink"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            required
          />
        </label>
        <button type="submit" className="button primary h-12!" disabled={state === "busy"}>
          Email me a link
        </button>
      </form>
    </main>
  )
}
