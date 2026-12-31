import { existsSync } from "node:fs"
import { expect, test } from "vitest"
import { amazonUrl, around, onDesk } from "./hardware"
import { projects } from "./projects"

const items = [...onDesk, ...around]

test("every item has a picture", () => {
  const missing = items.filter(({ id }) => !existsSync(`public/products/${id}.webp`))
  expect(missing).toEqual([])
})

test("Amazon links carry the partner tag", () => {
  expect(amazonUrl("B0FHHV6YR5")).toBe(
    "https://www.amazon.de/dp/B0FHHV6YR5?tag=felixvemmerpersonalblog-21&language=en_GB",
  )
  for (const { amazon } of items) {
    if (amazon) expect(amazon.asin).toMatch(/^B0[A-Z0-9]{8}$/)
  }
})

test("the projects on the home page exist and have an icon", () => {
  const featured = projects.filter(({ featured }) => featured)
  expect(featured).toHaveLength(3)
  for (const { id } of featured) expect(existsSync(`public/screenshots/${id}-icon.webp`)).toBe(true)
})
