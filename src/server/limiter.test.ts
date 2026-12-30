import { expect, it } from "vitest"
import { createLimiter } from "./limiter.server"

it("stops a key at its maximum, leaves others alone, and opens again after the window", () => {
  const limiter = createLimiter({ max: 2, windowMs: 1000 })
  expect([0, 1, 2].map((now) => limiter.allow("a", now))).toEqual([true, true, false])
  expect(limiter.allow("b", 2)).toBe(true)
  expect(limiter.allow("a", 1002)).toBe(true)
})
