import { and, count, desc, eq, gt } from "drizzle-orm"
import { guestbookNotes } from "../../drizzle/schema"
import { newId } from "../lib/ids"
import { SITE } from "../lib/site"
import type { Database } from "./db.server"

export const NOTES_PER_DAY = 3
const LISTED = 100
const DAY_MS = 24 * 60 * 60 * 1000

export type Viewer = { id: string; email: string; emailVerified: boolean }

export function isOwner(viewer: Viewer | null) {
  return viewer?.emailVerified === true && viewer.email.toLowerCase() === SITE.email
}

export async function listNotes(db: Database, viewer: Viewer | null) {
  const rows = await db
    .select()
    .from(guestbookNotes)
    .orderBy(desc(guestbookNotes.createdAt))
    .limit(LISTED)
  return rows.map((row) => ({
    id: row.id,
    name: row.displayName,
    body: row.body,
    createdAt: row.createdAt.toISOString(),
    canDelete: row.userId === viewer?.id || isOwner(viewer),
  }))
}

export async function addNote(
  db: Database,
  viewer: Viewer,
  note: { name: string; body: string },
): Promise<"added" | "limit"> {
  const [today] = await db
    .select({ notes: count() })
    .from(guestbookNotes)
    .where(
      and(
        eq(guestbookNotes.userId, viewer.id),
        gt(guestbookNotes.createdAt, new Date(Date.now() - DAY_MS)),
      ),
    )
  if ((today?.notes ?? 0) >= NOTES_PER_DAY) return "limit"
  await db.insert(guestbookNotes).values({
    id: newId("guestbook"),
    userId: viewer.id,
    displayName: note.name,
    body: note.body,
  })
  return "added"
}

/** The writer can delete their own note, Felix can delete any. */
export async function deleteNote(db: Database, viewer: Viewer, id: string) {
  await db
    .delete(guestbookNotes)
    .where(
      isOwner(viewer)
        ? eq(guestbookNotes.id, id)
        : and(eq(guestbookNotes.id, id), eq(guestbookNotes.userId, viewer.id)),
    )
}
