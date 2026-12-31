import { sql } from "drizzle-orm"
import { check, index, pgTable, text, timestamp } from "drizzle-orm/pg-core"
import { users } from "./auth"

export const guestbookNotes = pgTable(
  "guestbook_notes",
  {
    id: text("id").primaryKey(),
    userId: text("user_id")
      .notNull()
      .references(() => users.id, { onDelete: "cascade" }),
    /** What the writer chose to show, not the name of their account. */
    displayName: text("display_name").notNull(),
    body: text("body").notNull(),
    createdAt: timestamp("created_at", { withTimezone: true }).defaultNow().notNull(),
  },
  (table) => [
    index("guestbook_notes_created_at_idx").on(table.createdAt),
    index("guestbook_notes_user_id_idx").on(table.userId),
    check("guestbook_notes_body_length", sql`char_length(${table.body}) between 1 and 280`),
  ],
)
