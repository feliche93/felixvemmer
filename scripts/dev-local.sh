#!/bin/bash
# Runs the site (or the given command) with a local database and no secrets. Google and email sign-in do not work here.
set -euo pipefail

docker compose up -d --wait postgres

export DATABASE_URL="postgres://postgres:postgres@127.0.0.1:5455/felixvemmer"
export BETTER_AUTH_SECRET="only-for-local-development-0123456789"
export BASE_URL="${BASE_URL:-http://localhost:3220}"
export GOOGLE_CLIENT_ID="local" GOOGLE_CLIENT_SECRET="local" PLUNK_SECRET_KEY="local"

# Nothing listens there: a local sign-in link must not leave this machine.
export PLUNK_API_URL="${PLUNK_API_URL:-http://127.0.0.1:9}"

bun scripts/migrate.ts
if [ $# -eq 0 ]; then set -- bunx vite dev; fi
exec "$@"
