/**
 * Counts per key in this process's memory: the site runs as one server, and a restart may forget.
 * `take` uses up one turn and returns a function that gives it back, or null when none is left.
 */
export function createLimiter({ max, windowMs }: { max: number; windowMs: number }) {
  const turns = new Map<string, number[]>()
  return {
    take(key: string, now = Date.now()): (() => void) | null {
      for (const [known, times] of turns) {
        const current = times.filter((time) => time > now - windowMs)
        if (current.length > 0) turns.set(known, current)
        else turns.delete(known)
      }
      const used = turns.get(key) ?? []
      if (used.length >= max) return null
      turns.set(key, [...used, now])
      return () => {
        const times = turns.get(key) ?? []
        const index = times.indexOf(now)
        if (index >= 0) turns.set(key, times.toSpliced(index, 1))
      }
    },
  }
}

/** The inbox behind an address: `a.da+news@gmail.com` and `ada@gmail.com` are the same one. */
export function inboxOf(email: string) {
  const [name = "", domain = ""] = email.trim().toLowerCase().split("@")
  const person = name.split("+")[0] ?? name
  const isGmail = domain === "gmail.com" || domain === "googlemail.com"
  return isGmail ? `${person.replaceAll(".", "")}@gmail.com` : `${person}@${domain}`
}
