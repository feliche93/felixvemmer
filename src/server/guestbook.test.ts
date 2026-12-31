import { PGlite } from "@electric-sql/pglite"
import { drizzle } from "drizzle-orm/pglite"
import { migrate } from "drizzle-orm/pglite/migrator"
import { beforeEach, expect, it } from "vitest"
import * as schema from "../../drizzle/schema"
import { SITE } from "../lib/site"
import type { Database } from "./db.server"
import { addNote, deleteNote, isOwner, listNotes, NOTES_PER_DAY } from "./guestbook.server"

let db: Database
const ada = { id: "ada", email: "ada@example.com", emailVerified: true }
const bob = { id: "bob", email: "bob@example.com", emailVerified: true }
const felix = { id: "felix", email: SITE.email, emailVerified: true }

beforeEach(async () => {
  const memory = drizzle(new PGlite(), { schema })
  await migrate(memory, { migrationsFolder: "drizzle/migration" })
  db = memory
  const now = new Date()
  await db
    .insert(schema.users)
    .values(
      [ada, bob, felix].map((user) => ({ ...user, name: "", createdAt: now, updatedAt: now })),
    )
})

it("lets only the writer and Felix delete a note", async () => {
  await addNote(db, ada, { name: "Ada", body: "Hi" })
  const [note] = await listNotes(db, bob)
  expect(note?.canDelete).toBe(false)
  await deleteNote(db, bob, note?.id ?? "")
  expect(await listNotes(db, null)).toHaveLength(1)

  expect((await listNotes(db, ada))[0]?.canDelete).toBe(true)
  await deleteNote(db, felix, note?.id ?? "")
  expect(await listNotes(db, null)).toHaveLength(0)
})

it("does not trust Felix's address until it is verified", () => {
  expect(isOwner(felix)).toBe(true)
  expect(isOwner({ ...felix, emailVerified: false })).toBe(false)
  expect(isOwner(null)).toBe(false)
})

it("always shows writers their own notes, even below a hundred newer ones", async () => {
  await addNote(db, ada, { name: "Ada", body: "first" })
  const later = new Date(Date.now() + 60_000)
  await db.insert(schema.guestbookNotes).values(
    Array.from({ length: 100 }, (_, index) => ({
      id: `note_${index}`,
      userId: bob.id,
      displayName: "Bob",
      body: "hi",
      createdAt: later,
    })),
  )
  expect(await listNotes(db, null)).toHaveLength(100)
  const seen = await listNotes(db, ada)
  expect(seen).toHaveLength(101)
  expect(seen.at(-1)).toMatchObject({ body: "first", canDelete: true })
})

it("adds no more than the daily notes when they arrive together", async () => {
  // This Postgres has one connection; the lock itself was tried against a real one.
  const results = await Promise.all(
    Array.from({ length: 8 }, (_, count) => addNote(db, ada, { name: "Ada", body: `${count}` })),
  )
  expect(results.filter((result) => result === "added")).toHaveLength(NOTES_PER_DAY)
})

it("stops one person after a few notes a day, not everyone", async () => {
  for (let count = 0; count < NOTES_PER_DAY; count++) {
    expect(await addNote(db, ada, { name: "Ada", body: `${count}` })).toBe("added")
  }
  expect(await addNote(db, ada, { name: "Ada", body: "one more" })).toBe("limit")
  expect(await addNote(db, bob, { name: "Bob", body: "Hi" })).toBe("added")
})
