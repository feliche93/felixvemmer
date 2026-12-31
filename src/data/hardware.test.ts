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
  for (const { amazon } of items) {
    if (!amazon) continue
    expect(amazon.asin).toMatch(/^B0[A-Z0-9]{8}$/)
    expect(new URL(amazonUrl(amazon.asin)).searchParams.get("tag")).toBe(
      "felixvemmerpersonalblog-21",
    )
  }
})

test("the projects on the home page exist and have an icon", () => {
  const featured = projects.filter(({ featured }) => featured)
  expect(featured).toHaveLength(3)
  for (const { id } of featured) expect(existsSync(`public/screenshots/${id}-icon.webp`)).toBe(true)
})
