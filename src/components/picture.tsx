import type { ComponentProps } from "react"

const SMALL = 760

/** A picture from public/. `bun run images` made the small variant next to it. */
export function Picture({
  src,
  width,
  height,
  alt,
  sizes = "(min-width: 800px) 720px, 100vw",
  ...rest
}: Omit<ComponentProps<"img">, "src" | "width"> & { src: string; width?: number | string }) {
  const hasSmall = src.startsWith("/") && Number(width) > SMALL
  return (
    <img
      loading="lazy"
      decoding="async"
      {...rest}
      src={src}
      alt={alt ?? ""}
      width={width}
      height={height}
      srcSet={
        hasSmall
          ? `${encodeURI(src.replace(/\.webp$/, `-${SMALL}.webp`))} ${SMALL}w, ${encodeURI(src)} ${width}w`
          : undefined
      }
      sizes={hasSmall ? sizes : undefined}
    />
  )
}
