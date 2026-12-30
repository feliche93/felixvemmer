import { drizzle } from "drizzle-orm/node-postgres"
import { migrate } from "drizzle-orm/node-postgres/migrator"
import { Pool } from "pg"

const connectionString = process.env.DATABASE_URL
if (!connectionString) throw new Error("DATABASE_URL is not set")

const pool = new Pool({ connectionString, max: 1, connectionTimeoutMillis: 8_000 })
try {
  await migrate(drizzle(pool), { migrationsFolder: "drizzle/migration" })
  console.log("Migrations are up to date")
} finally {
  await pool.end()
}
