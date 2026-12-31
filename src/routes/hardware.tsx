import { createFileRoute } from "@tanstack/react-router"
import { ArrowUpRight } from "lucide-react"
import { useState } from "react"
import { Desk } from "../components/desk"
import { amazonUrl, around, type HardwareItem, onDesk, siteStack, software } from "../data/hardware"
import { pageHead } from "../lib/site"

export const Route = createFileRoute("/hardware")({
  head: () =>
    pageHead({
      path: "/hardware",
      title: "Hardware",
      description:
        "The desk Felix Vemmer works at: Mac Studio, a 40-inch monitor, a keypad full of coding agents, and the software on it.",
    }),
  component: Hardware,
})

function Product({ item, small }: { item: HardwareItem; small?: boolean }) {
  return (
    <>
      <img
        src={`/products/${item.id}.webp`}
        alt=""
        width={760}
        height={570}
        loading="lazy"
        decoding="async"
        className="aspect-[4/3] w-full object-cover dark:brightness-90"
      />
      <div className={`flex grow flex-col ${small ? "p-5" : "p-6"}`}>
        <h3 className={small ? "text-xl" : "text-2xl"}>{item.name}</h3>
        <p className={`mt-1 text-sm ${small ? "text-soft" : "text-hi"}`}>{item.what}</p>
        {item.text && <p className="mt-3 text-soft leading-relaxed">{item.text}</p>}
        <p className="mt-auto flex flex-wrap gap-x-5 gap-y-1 pt-4 text-[15px]">
          {item.amazon && (
            <a
              href={amazonUrl(item.amazon.asin)}
              rel="sponsored nofollow noopener"
              className="link"
            >
              {item.amazon.label ?? "See it on Amazon"}*
              <span className="sr-only"> ({item.name})</span>
              <ArrowUpRight size={15} className="inline" />
            </a>
          )}
          {item.links?.map(({ href, label }) => (
            <a key={href} href={href} className="link">
              {label}
              <ArrowUpRight size={15} className="inline" />
            </a>
          ))}
        </p>
      </div>
    </>
  )
}

/** The first ones share a row in twos, the rest in threes, so that ten of them fill every row. */
const WIDE = 4

function Hardware() {
  const [active, setActive] = useState<string | null>(null)
  const item = onDesk.find(({ id }) => id === active)
  return (
    <main data-page="ok" className="page pt-16 sm:pt-24">
      <h1 className="text-6xl sm:text-8xl">Hardware</h1>
      <p className="mt-6 min-h-[3.7rem] max-w-xl text-lg text-soft leading-relaxed sm:min-h-0">
        {item
          ? `${item.name}: ${item.what}`
          : "The desk I work at. Point at something to see what it is."}
      </p>
      <div className="mt-10">
        <Desk active={active} onPick={setActive} />
      </div>
      <h2 className="mt-16 text-4xl sm:text-5xl">On the desk</h2>
      <p className="mt-4 max-w-2xl text-soft leading-relaxed">
        * Affiliate link. As an Amazon Associate I earn from qualifying purchases. You pay the same
        price.
      </p>
      <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-6">
        {onDesk.map((item, position) => (
          <li
            key={item.id}
            onPointerEnter={(event) => event.pointerType === "mouse" && setActive(item.id)}
            onPointerLeave={() => setActive(null)}
            data-active={active === item.id}
            className={`flex flex-col overflow-hidden rounded-3xl border bg-card transition-colors duration-300 data-[active=true]:border-hi ${position < WIDE ? "lg:col-span-3" : "lg:col-span-2"}`}
          >
            <Product item={item} />
          </li>
        ))}
      </ul>
      <h2 className="mt-20 text-4xl sm:text-5xl">Around it</h2>
      <p className="mt-4 text-soft">* Affiliate link, as above.</p>
      <ul className="mt-8 grid gap-4 sm:grid-cols-6 lg:grid-cols-5">
        {around.map((item) => (
          <li
            key={item.id}
            className="flex flex-col overflow-hidden rounded-3xl border bg-card sm:col-span-2 lg:col-span-1 sm:max-lg:nth-[-n+2]:col-span-3"
          >
            <Product item={item} small />
          </li>
        ))}
      </ul>
      <h2 id="software" className="mt-20 text-4xl sm:text-5xl">
        Software
      </h2>
      <ul className="mt-6 grid gap-x-12 sm:grid-cols-2">
        {software.map((app) => (
          <li key={app.name} className="flex justify-between gap-6 border-b py-4">
            <span className="font-medium">{app.name}</span>
            <span className="text-right text-soft">{app.text}</span>
          </li>
        ))}
      </ul>
      <p className="mt-10 max-w-2xl text-soft leading-relaxed">
        This site runs on {siteStack.slice(0, -1).join(", ")} and {siteStack.at(-1)}. The{" "}
        <a href="https://github.com/feliche93/felixvemmer" className="link text-ink">
          code is on GitHub
        </a>
        .
      </p>
    </main>
  )
}
