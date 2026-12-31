/**
 * Turns every PNG, JPEG and GIF under public/ into WebP and deletes the original.
 * `x.webp` is at most 1520 px wide (twice the text column); `x-760.webp` is the small variant that
 * the page offers to phones. Run `bun run images` after adding a picture, and reference the .webp.
 */
import { existsSync } from "node:fs"
import { readdir, unlink } from "node:fs/promises"
import { join } from "node:path"
import sharp from "sharp"

const KEEP = /^public\/(favicon|icon|apple-touch-icon|og)[^/]*$/
const LARGE = 1520
const SMALL = 760

const files = (await readdir("public", { recursive: true, withFileTypes: true }))
  .filter((entry) => entry.isFile() && /\.(png|jpe?g|gif|webp)$/i.test(entry.name))
  .map((entry) => join(entry.parentPath, entry.name))
  .filter((file) => !KEEP.test(file) && !file.endsWith(`-${SMALL}.webp`))

for (const file of files) {
  const base = file.replace(/\.[a-z]+$/i, "")
  const large = `${base}.webp`
  const small = `${base}-${SMALL}.webp`
  const isNew = !file.endsWith(".webp")
  // "none": a few old screenshots have damaged checksums but still decode.
  const { width = 0, pages = 1 } = await sharp(file, { failOn: "none" }).metadata()
  const animated = pages > 1
  const options = { animated, failOn: "none" } as const
  const quality = animated ? 60 : 82

  if ((isNew || !existsSync(small)) && width > SMALL) {
    await sharp(file, options).resize({ width: SMALL }).webp({ quality }).toFile(small)
  }
  if (isNew) {
    // A narrower picture replaces a wide one: its old small variant must go.
    if (width <= SMALL && existsSync(small)) await unlink(small)
    await sharp(file, options)
      .resize({ width: LARGE, withoutEnlargement: true })
      .webp({ quality })
      .toFile(large)
    await unlink(file)
    console.log(large)
  }
}
