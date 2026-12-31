import { createServerFn } from "@tanstack/react-start"
import { getRequestHeaders } from "@tanstack/react-start/server"
import { z } from "zod"
import { auth } from "../server/auth.server"
import { db } from "../server/db.server"
import { addNote, deleteNote, listNotes } from "../server/guestbook.server"

export const NOTE_MAX = 280
export const NAME_MAX = 40

async function getViewer() {
  const session = await auth().api.getSession({ headers: getRequestHeaders() })
  return session?.user ?? null
}

/** An error reaches the browser with its message, and a database error's message is the query. */
async function withoutDetails<T>(work: () => Promise<T>) {
  try {
    return await work()
  } catch (error) {
    console.error(error)
    throw new Error("The guestbook is not available right now")
  }
}

export const fetchGuestbook = createServerFn({ method: "GET" }).handler(() =>
  withoutDetails(async () => {
    const viewer = await getViewer()
    return {
      notes: await listNotes(db(), viewer),
      viewer: viewer ? { firstName: viewer.name.split(" ")[0] ?? "" } : null,
    }
  }),
)

const NoteInput = z.object({
  name: z.string().trim().min(1).max(NAME_MAX),
  body: z.string().trim().min(1).max(NOTE_MAX),
})

export const signGuestbook = createServerFn({ method: "POST" })
  .validator(NoteInput)
  .handler(({ data }) =>
    withoutDetails(async () => {
      const viewer = await getViewer()
      return viewer ? addNote(db(), viewer, data) : "signed-out"
    }),
  )

export const removeNote = createServerFn({ method: "POST" })
  .validator(z.object({ id: z.string().max(40) }))
  .handler(({ data }) =>
    withoutDetails(async () => {
      const viewer = await getViewer()
      if (viewer) await deleteNote(db(), viewer, data.id)
    }),
  )
