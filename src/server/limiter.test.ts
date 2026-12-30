import { expect, it } from "vitest"
import { createLimiter, inboxOf } from "./limiter.server"

it("stops a key at its maximum, leaves others alone, and opens again after the window", () => {
  const limiter = createLimiter({ max: 2, windowMs: 1000 })
  const taken = [0, 1, 2].map((now) => limiter.take("a", now) !== null)
  expect(taken).toEqual([true, true, false])
  expect(limiter.take("b", 2)).not.toBeNull()
  expect(limiter.take("a", 1002)).not.toBeNull()
})

it("gives a turn back", () => {
  const limiter = createLimiter({ max: 1, windowMs: 1000 })
  limiter.take("a", 0)?.()
  expect(limiter.take("a", 1)).not.toBeNull()
})

it("sees through spellings of one inbox", () => {
  expect(inboxOf("A.da+news@googlemail.com")).toBe("ada@gmail.com")
  expect(inboxOf("a.da+news@example.com")).toBe("a.da@example.com")
})
