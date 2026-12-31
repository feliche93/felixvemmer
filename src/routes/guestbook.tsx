import { createFileRoute, Link } from "@tanstack/react-router"
import { Trash2 } from "lucide-react"
import { type FormEvent, useCallback, useEffect, useState } from "react"
import { fetchGuestbook, NAME_MAX, NOTE_MAX, removeNote, signGuestbook } from "../lib/guestbook"
import { formatDate, pageHead } from "../lib/site"

export const Route = createFileRoute("/guestbook")({
  head: () =>
    pageHead({
      path: "/guestbook",
      title: "Guestbook",
      description: "Leave a note on Felix Vemmer's website.",
    }),
  component: Guestbook,
})

type Guests = Awaited<ReturnType<typeof fetchGuestbook>>

const PROBLEMS = {
  limit: "That's three notes today. Come back tomorrow for the next one.",
  "signed-out": "You are signed out. Sign in again, then send your note.",
  failed: "Your note wasn't saved. Check your connection and send it again.",
}

function NoteForm({ firstName, onAdded }: { firstName: string; onAdded: () => Promise<void> }) {
  const [name, setName] = useState(firstName)
  const [body, setBody] = useState("")
  const [sending, setSending] = useState(false)
  const [problem, setProblem] = useState<keyof typeof PROBLEMS | null>(null)

  async function send(event: FormEvent) {
    event.preventDefault()
    setSending(true)
    setProblem(null)
    try {
      const result = await signGuestbook({ data: { name, body } })
      if (result === "added") {
        setBody("")
        await onAdded()
      } else setProblem(result)
    } catch {
      setProblem("failed")
    } finally {
      setSending(false)
    }
  }

  return (
    <form onSubmit={send} className="grid gap-3 rounded-3xl border bg-card p-5 sm:p-6">
      <label className="grid gap-1.5 text-soft text-sm">
        Your name, as everyone will see it
        <input
          className="field text-ink"
          value={name}
          onChange={(event) => setName(event.target.value)}
          maxLength={NAME_MAX}
          required
        />
      </label>
      <label className="grid gap-1.5 text-soft text-sm">
        Your note
        <textarea
          className="field min-h-28 text-ink"
          value={body}
          onChange={(event) => setBody(event.target.value)}
          maxLength={NOTE_MAX}
          required
        />
      </label>
      <div className="flex items-center justify-between gap-4">
        <span className="text-soft text-sm tabular-nums">
          {body.length} / {NOTE_MAX}
        </span>
        <button type="submit" className="button primary" disabled={sending}>
          {sending ? "Signing…" : "Sign the guestbook"}
        </button>
      </div>
      {problem && (
        <p role="alert" className="text-sm">
          {PROBLEMS[problem]}
        </p>
      )}
    </form>
  )
}

function Guestbook() {
  const [guests, setGuests] = useState<Guests | "failed" | null>(null)
  const [stuckNote, setStuckNote] = useState<string | null>(null)

  const refresh = useCallback(
    () =>
      fetchGuestbook().then(setGuests, () => {
        setGuests((shown) => (shown && shown !== "failed" ? shown : "failed"))
      }),
    [],
  )
  useEffect(() => {
    refresh()
  }, [refresh])

  const loaded = guests !== null && guests !== "failed"
  return (
    <main
      data-page="ok"
      className="page grid gap-x-16 gap-y-10 pt-16 sm:pt-24 lg:grid-cols-[1fr_26rem]"
    >
      <div>
        <h1 className="text-6xl sm:text-8xl">Guestbook</h1>
        <p className="mt-6 max-w-md text-lg text-soft leading-relaxed">
          You were here. Leave a note so I know, and so does everyone after you.
        </p>
        <ul className="mt-12" aria-busy={guests === null}>
          {loaded &&
            guests.notes.map((note) => (
              <li key={note.id} className="rise border-t py-6 first:border-t-0">
                <p className="wrap-anywhere whitespace-pre-line text-lg leading-relaxed">
                  {note.body}
                </p>
                <p className="mt-2 flex items-center gap-3 text-soft text-sm">
                  <span className="font-medium text-ink">{note.name}</span>
                  {formatDate(note.createdAt)}
                  {note.canDelete && (
                    <button
                      type="button"
                      aria-label={`Delete the note by ${note.name}`}
                      className="p-1 hover:text-ink"
                      onClick={() => {
                        setStuckNote(null)
                        removeNote({ data: { id: note.id } }).then(refresh, () =>
                          setStuckNote(note.id),
                        )
                      }}
                    >
                      <Trash2 size={15} />
                    </button>
                  )}
                  {stuckNote === note.id && <span role="alert">Not deleted. Try again.</span>}
                </p>
              </li>
            ))}
        </ul>
        {loaded && guests.notes.length === 0 && (
          <p className="text-soft">The first page is still empty. It could be yours.</p>
        )}
        {guests === "failed" && (
          <p className="text-soft">
            The notes didn't load.{" "}
            <button type="button" className="link text-ink" onClick={refresh}>
              Try again
            </button>
          </p>
        )}
      </div>
      <div className="lg:pt-4">
        {loaded && guests.viewer && (
          <NoteForm firstName={guests.viewer.firstName} onAdded={refresh} />
        )}
        {loaded && !guests.viewer && (
          <div className="rounded-3xl border bg-card p-6">
            <p className="font-display text-2xl tracking-tight">Want to sign?</p>
            <p className="mt-2 text-soft leading-relaxed">
              You need to sign in first. It keeps the spam out, and you choose which name appears.
            </p>
            <Link to="/sign-in" search={{ next: "/guestbook" }} className="button primary mt-5">
              Sign in
            </Link>
          </div>
        )}
      </div>
    </main>
  )
}
