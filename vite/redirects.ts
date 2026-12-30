/** Addresses of the Next.js site (it had /en and /de) and where they live now. */
const MOVED: Record<string, string> = {
  "/en": "/",
  "/de": "/",
  "/en/blog": "/blog",
  "/de/blog": "/blog",
  "/de/blog/warum-next-js": "/blog/why-next-js",
  "/de/blog/webanwendung-programmieren-lassen": "/blog",
  "/de/ueber-uns": "/about",
  "/de/about": "/about",
  "/en/about": "/about",
  "/en/playground": "/",
  "/de/playground": "/",
  "/sign-up": "/sign-in",
  "/tech-stack": "/hardware",
  "/consulting-services": "/about",
}
for (const locale of ["en", "de"]) {
  MOVED[`/${locale}/pages/about`] = "/about"
  MOVED[`/${locale}/pages/hardware`] = "/hardware"
  MOVED[`/${locale}/pages/tech-stack`] = "/hardware"
  MOVED[`/${locale}/pages/consulting-services`] = "/about"
  MOVED[`/${locale}/hardware`] = "/hardware"
  MOVED[`/${locale}/tech-stack`] = "/hardware"
  MOVED[`/${locale}/consulting-services`] = "/about"
  MOVED[`/${locale}/sign-in`] = "/sign-in"
  MOVED[`/${locale}/sign-up`] = "/sign-in"
}

export function redirectRules(slugs: string[]) {
  const all = { ...MOVED }
  for (const slug of slugs) {
    all[`/en/blog/${slug}`] = `/blog/${slug}`
    all[`/${slug}`] = `/blog/${slug}`
  }
  return Object.fromEntries(
    Object.entries(all).map(([from, to]) => [from, { redirect: { to, status: 301 as const } }]),
  )
}
