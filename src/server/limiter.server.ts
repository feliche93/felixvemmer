/**
 * Counts per key in this process's memory: the site runs as one server, and a restart may forget.
 * `allow` answers whether the key may go once more within the window.
 */
export function createLimiter({ max, windowMs }: { max: number; windowMs: number }) {
  const hits = new Map<string, number[]>()
  return {
    allow(key: string, now = Date.now()) {
      for (const [known, times] of hits) {
        if (times.every((time) => time <= now - windowMs)) hits.delete(known)
      }
      const recent = (hits.get(key) ?? []).filter((time) => time > now - windowMs)
      if (recent.length >= max) return false
      hits.set(key, [...recent, now])
      return true
    },
  }
}
