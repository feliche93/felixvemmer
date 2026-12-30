import { createFileRoute, Link } from "@tanstack/react-router"
import { useState } from "react"
import { authClient } from "../lib/auth-client"
import { pageHead } from "../lib/site"

export const Route = createFileRoute("/account")({
  head: () => pageHead({ path: "/account", title: "Account", noindex: true }),
  component: Account,
})

const OFFLINE = "That didn't work, so you are still signed in. Check your connection and try again."
const STALE = "Please sign out and in again first. That proves it's you."

function Account() {
  const { data: session, isPending } = authClient.useSession()
  const [message, setMessage] = useState<string | null>(null)

  async function run(action: () => Promise<string | undefined>) {
    setMessage(null)
    try {
      setMessage((await action()) ?? null)
    } catch {
      setMessage(OFFLINE)
    }
  }

  const addPasskey = () =>
    run(async () => {
      const result = await authClient.passkey.addPasskey()
      if (!result?.error) return "Passkey added. Use it next time."
      const isStale = "code" in result.error && result.error.code === "SESSION_NOT_FRESH"
      return isStale ? STALE : "No passkey was added."
    })

  const deleteAccount = () =>
    run(async () => {
      const question = "Delete your account and all your guestbook notes? You can't undo this."
      if (!window.confirm(question)) return
      const { error } = await authClient.deleteUser()
      if (error) return STALE
      window.location.assign("/")
    })

  const signOut = () =>
    run(async () => {
      const { error } = await authClient.signOut()
      if (error) return OFFLINE
      window.location.assign("/")
    })

  return (
    <main data-page="ok" className="page max-w-xl! min-h-[50dvh] pt-24">
      <h1 className="text-5xl sm:text-6xl">Account</h1>
      {!isPending && !session && (
        <>
          <p className="mt-5 text-lg text-soft">You are not signed in.</p>
          <Link to="/sign-in" className="button primary mt-6">
            Sign in
          </Link>
        </>
      )}
      {session && (
        <>
          <p className="mt-5 text-lg text-soft">Signed in as {session.user.email}</p>
          <div className="mt-8 flex flex-wrap gap-2.5">
            <Link to="/guestbook" className="button primary">
              Sign the guestbook
            </Link>
            <button type="button" className="button" onClick={addPasskey}>
              Add a passkey
            </button>
            <button type="button" className="button" onClick={signOut}>
              Sign out
            </button>
          </div>
          <button type="button" className="link mt-14 text-soft text-sm" onClick={deleteAccount}>
            Delete my account
          </button>
        </>
      )}
      {message && (
        <p role="status" className="mt-6">
          {message}
        </p>
      )}
    </main>
  )
}
