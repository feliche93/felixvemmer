import { drizzle } from "drizzle-orm/node-postgres"
import { migrate } from "drizzle-orm/node-postgres/migrator"
import { Pool } from "pg"
import { env } from "../src/server/env.server"

// Checks all settings, not only the one it needs: the container runs this before the server, so a
// missing one stops the deploy instead of breaking sign-in unnoticed.
const { DATABASE_URL } = env()

const pool = new Pool({ connectionString: DATABASE_URL, max: 1, connectionTimeoutMillis: 8_000 })
try {
  await migrate(drizzle(pool), { migrationsFolder: "drizzle/migration" })
  console.log("Migrations are up to date")
} finally {
  await pool.end()
}
