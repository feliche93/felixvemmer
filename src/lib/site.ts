export const SITE = {
  url: "https://felixvemmer.com",
  name: "Felix Vemmer",
  description:
    "Felix Vemmer builds software products in Berlin and writes about what he learns. Co-founder of viral.app.",
  email: "felix.vemmer@gmail.com",
  links: {
    x: "https://x.com/felixvemmer",
    linkedin: "https://www.linkedin.com/in/felix-vemmer/",
    github: "https://github.com/feliche93",
  },
} as const

export type HeadInput = {
  path: string
  title?: string
  description?: string
  image?: string
  article?: { published: string; modified?: string }
  noindex?: boolean
}

/** Title, description, canonical and share card of one page. */
export function pageHead({ path, title, description, image, article, noindex }: HeadInput) {
  const url = SITE.url + (path === "/" ? "" : path)
  const fullTitle = title ? `${title} | ${SITE.name}` : `${SITE.name}: builds products in Berlin`
  const text = description ?? SITE.description
  const picture = SITE.url + (image ?? "/og.png")
  return {
    meta: [
      { title: fullTitle },
      { name: "description", content: text },
      { property: "og:site_name", content: SITE.name },
      { property: "og:type", content: article ? "article" : "website" },
      { property: "og:title", content: title ?? SITE.name },
      { property: "og:description", content: text },
      { property: "og:url", content: url },
      { property: "og:image", content: picture },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:site", content: "@felixvemmer" },
      ...(article
        ? [
            { property: "article:published_time", content: article.published },
            { property: "article:modified_time", content: article.modified ?? article.published },
          ]
        : []),
      ...(noindex ? [{ name: "robots", content: "noindex" }] : []),
    ],
    links: [{ rel: "canonical", href: url }],
  }
}

const DATE = new Intl.DateTimeFormat("en-US", {
  year: "numeric",
  month: "long",
  day: "numeric",
  timeZone: "UTC",
})

export function formatDate(date: string) {
  return DATE.format(new Date(date))
}
