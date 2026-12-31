/**
 * Copies the accounts of the old Neon database into the new Postgres. Run it once, at the switch:
 *
 *   OLD_DATABASE_URL=... DATABASE_URL=... bun scripts/copy-users.ts          # counts only
 *   OLD_DATABASE_URL=... DATABASE_URL=... bun scripts/copy-users.ts --write
 *
 * Write into an empty, migrated database right before the switch, and never again afterwards: a
 * later run would bring back people who deleted their account.
 *
 * It only reads from the old database, and rows that already exist in the new one stay as they are.
 * Sessions stay behind (everyone signs in again), and so do Google's tokens: nothing uses them.
 */
import { Pool } from "pg"

const TABLES = {
  users: ["id", "name", "email", "email_verified", "image", "created_at", "updated_at"],
  accounts: ["id", "account_id", "provider_id", "user_id", "scope", "created_at", "updated_at"],
  passkeys: [
    "id",
    "name",
    "public_key",
    "user_id",
    "credential_id",
    "counter",
    "device_type",
    "backed_up",
    "transports",
    "created_at",
    "aaguid",
  ],
}

const { OLD_DATABASE_URL, DATABASE_URL } = process.env
if (!OLD_DATABASE_URL || !DATABASE_URL) throw new Error("Set OLD_DATABASE_URL and DATABASE_URL")
if (OLD_DATABASE_URL === DATABASE_URL) throw new Error("Both point at the same database")

const write = process.argv.includes("--write")
const source = new Pool({ connectionString: OLD_DATABASE_URL, max: 1 })
const target = new Pool({ connectionString: DATABASE_URL, max: 1 })
const [from, to] = await Promise.all([source.connect(), target.connect()])

try {
  // Repeatable read: people may still sign up on the old site between two of these queries.
  await from.query("begin transaction isolation level repeatable read read only")
  await to.query("begin")
  /** People who already signed up in the new database with the same email. Theirs is the newer. */
  const known = new Set<string>()
  for (const [table, columns] of Object.entries(TABLES)) {
    const names = columns.map((column) => `"${column}"`).join(", ")
    // A passkey on an unproven email could belong to someone else. Those people add a new one.
    const filter =
      table === "passkeys" ? "where user_id in (select id from users where email_verified)" : ""
    const { rows } = await from.query(`select ${names} from "${table}" ${filter}`)
    let copied = 0
    let skipped = 0
    for (const row of rows) {
      if (known.has(row.user_id)) {
        skipped++
        continue
      }
      const slots = columns.map((_, index) => `$${index + 1}`).join(", ")
      const result = await to.query(
        `insert into "${table}" (${names}) values (${slots}) on conflict do nothing`,
        columns.map((column) => row[column]),
      )
      copied += result.rowCount ?? 0
      if (table !== "users" || result.rowCount) continue
      const { rowCount } = await to.query("select 1 from users where id = $1", [row.id])
      if (!rowCount) known.add(row.id)
    }
    console.log(`${table}: ${rows.length} old, ${copied} copied, ${skipped} of people already here`)
  }
  const { rows: unproven } = await from.query(
    "select count(*)::int as count from passkeys where user_id not in (select id from users where email_verified)",
  )
  console.log(`passkeys left behind because the email is not proven: ${unproven[0].count}`)
  await to.query(write ? "commit" : "rollback")
  console.log(write ? "Saved" : "Dry run, nothing saved. Add --write to save.")
} catch (error) {
  await to.query("rollback")
  throw error
} finally {
  from.release()
  to.release()
  await Promise.all([source.end(), target.end()])
}
