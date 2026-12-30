import { drizzle } from "drizzle-orm/node-postgres"
import type { PgDatabase, PgQueryResultHKT } from "drizzle-orm/pg-core"
import { Pool } from "pg"
import * as schema from "../../drizzle/schema"
import { env } from "./env.server"

/** What the queries need, so tests can pass an in-memory Postgres. */
export type Database = PgDatabase<PgQueryResultHKT, typeof schema>

let cached: Database | undefined

export function db(): Database {
  cached ??= drizzle(
    new Pool({ connectionString: env().DATABASE_URL, max: 5, connectionTimeoutMillis: 8_000 }),
    { schema },
  )
  return cached
}
