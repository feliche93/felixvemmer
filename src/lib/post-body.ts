import type { PostBody } from "virtual:post-bodies"
import { bodies } from "virtual:post-bodies"

type Loaded = Promise<PostBody> & { status?: "fulfilled"; value?: PostBody }

const cache = new Map<string, Loaded>()

/**
 * The compiled text of a post, for React's `use()`. The loader awaits it first. A promise that
 * carries `status` and `value` is read without suspending, so the server writes the whole post
 * into the page in one go; in the browser the server's text stays up while the chunk loads.
 */
export function loadPostBody(slug: string): Promise<PostBody> {
  const known = cache.get(slug)
  if (known) return known
  const load = bodies[slug]
  if (!load) throw new Error(`No post "${slug}"`)
  const promise: Loaded = load()
  promise.then(
    (value) => Object.assign(promise, { status: "fulfilled", value }),
    // A failed download must not stick: the next visit tries again.
    () => cache.delete(slug),
  )
  cache.set(slug, promise)
  return promise
}
