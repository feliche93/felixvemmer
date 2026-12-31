# felixvemmer.com

Felix Vemmer's website: a blog, projects, hardware and a guestbook. TanStack Start, prerendered to
static pages, with Better Auth and Postgres behind the guestbook. Runs on Coolify.

## Run it

```bash
bun install
bun run dev:local   # http://localhost:3220 with a local Postgres (Docker), no secrets
bun run checks      # lint, types, tests
```

`bun run dev` uses the settings from Infisical (`dev`) instead, so sign-in emails are sent. Google
sign-in also needs `http://localhost:3220/api/auth/callback/google` in the Google console.
`bun run smoke <address>` checks a running build: status codes, redirects and cache headers.

## Write a post

Add `content/blog/<address>.mdx`:

```mdx
---
title: 'The full title'
shortTitle: 'The title in lists'
description: 'One or two sentences.'
date: '2027-01-15'
topic: 'AI' # AI, Web, SaaS, Tools, Data or Career
image: '/posts/<address>/cover.webp'
published: true
---

Markdown here. These components work without an import: Image, Callout, LinkButton,
RelatedPostCard, YouTubeEmbed, Tweet.
```

Put pictures (PNG, JPEG or GIF) into `public/posts/<address>/`, run `bun run images`, and use the
`.webp` files it leaves behind. A post with `published: false` never reaches the build.

## Where things are

| Path | What |
| --- | --- |
| `src/routes/` | Pages, feeds and the auth endpoint |
| `src/data/` | Projects, hardware, software, the Impressum address |
| `src/components/desk.tsx` | The drawing of the desk; ids match `src/data/hardware.ts` |
| `public/products/` | One picture per item in `src/data/hardware.ts`: `<id>.webp`, 760 by 570 |
| `src/styles/app.css` | Colors and type, light and dark |
| `vite/` | Reads the posts: metadata, table of contents, search text, Markdown version, redirects |
| `src/server/` | Settings, database, auth, email, guestbook. Never imported by the browser |

- Every page in `PRERENDERED` (`vite.config.ts`) is written to a file at build time, and the build
  fails when one of them does not render. The build needs no secrets.
- Each post is also there as Markdown under `/blog/<address>.md`, and `/llms.txt` lists them all.
- After changing `drizzle/schema/`, run `bun run db:generate`. Migrations run when the container
  starts.

## Settings

Infisical, project "Felix Vemmer", path `/`: `DATABASE_URL`, `BETTER_AUTH_SECRET`,
`GOOGLE_CLIENT_ID`, `GOOGLE_CLIENT_SECRET`, `PLUNK_SECRET_KEY`. Optional: `BASE_URL` when the site
does not run on https://felixvemmer.com. `VITE_RYBBIT_SITE_ID` is a build argument in Coolify.
