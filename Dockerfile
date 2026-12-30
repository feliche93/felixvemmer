# syntax=docker/dockerfile:1.10

# The build needs no secrets and no database: all pages are written to files here.
FROM oven/bun:1.3.14-debian AS builder
WORKDIR /app
# Vite and the server run on the same Node version; bun installs packages.
COPY --from=node:24-bookworm-slim /usr/local/bin/node /usr/local/bin/node
COPY package.json bun.lock bunfig.toml ./
RUN bun install --frozen-lockfile
COPY . .
# The site's id in Rybbit. Without it the pages carry no statistics script.
ARG VITE_RYBBIT_SITE_ID=""
RUN node node_modules/vite/bin/vite.js build \
  && bun build scripts/migrate.ts --target=node --outfile=migrate.mjs

FROM node:24-bookworm-slim AS runner
WORKDIR /app
ENV NODE_ENV=production PORT=3000 HOST=0.0.0.0 INFISICAL_DISABLE_UPDATE_CHECK=true
RUN apt-get update \
  && apt-get install -y --no-install-recommends ca-certificates curl \
  && curl -1sLf 'https://artifacts-cli.infisical.com/setup.deb.sh' | bash \
  && apt-get install -y --no-install-recommends infisical \
  && rm -rf /var/lib/apt/lists/*
COPY --from=builder --chown=node:node /app/.output ./.output
COPY --from=builder --chown=node:node /app/migrate.mjs ./migrate.mjs
COPY --from=builder --chown=node:node /app/drizzle/migration ./drizzle/migration
COPY --chmod=755 entrypoint.sh ./entrypoint.sh
USER node
EXPOSE 3000
HEALTHCHECK --interval=30s --timeout=3s --start-period=30s --retries=3 \
  CMD node -e "fetch('http://localhost:3000/api/health').then((r) => process.exit(r.ok ? 0 : 1), () => process.exit(1))"
CMD ["./entrypoint.sh"]
