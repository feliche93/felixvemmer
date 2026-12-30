/**
 * Copies the accounts of the old Neon database into the new Postgres. Run it once, at the switch:
 *
 *   OLD_DATABASE_URL=... DATABASE_URL=... bun scripts/copy-users.ts          # counts only
 *   OLD_DATABASE_URL=... DATABASE_URL=... bun scripts/copy-users.ts --write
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
const source = new Pool({
  connectionString: OLD_DATABASE_URL,
  max: 1,
  options: "-c default_transaction_read_only=on",
})
const target = new Pool({ connectionString: DATABASE_URL, max: 1 })
const client = await target.connect()

try {
  await client.query("begin")
  for (const [table, columns] of Object.entries(TABLES)) {
    const names = columns.map((column) => `"${column}"`).join(", ")
    const { rows } = await source.query(`select ${names} from "${table}"`)
    let copied = 0
    for (const row of rows) {
      const slots = columns.map((_, index) => `$${index + 1}`).join(", ")
      const result = await client.query(
        `insert into "${table}" (${names}) values (${slots}) on conflict do nothing`,
        columns.map((column) => row[column]),
      )
      copied += result.rowCount ?? 0
    }
    console.log(`${table}: ${rows.length} in the old database, ${copied} new`)
  }
  await client.query(write ? "commit" : "rollback")
  console.log(write ? "Saved" : "Dry run, nothing saved. Add --write to save.")
} catch (error) {
  await client.query("rollback")
  throw error
} finally {
  client.release()
  await Promise.all([source.end(), target.end()])
}
