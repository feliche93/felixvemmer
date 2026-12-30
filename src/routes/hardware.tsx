import { createFileRoute } from "@tanstack/react-router"
import { useState } from "react"
import { Desk } from "../components/desk"
import { around, onDesk, siteStack, software } from "../data/hardware"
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

function Hardware() {
  const [active, setActive] = useState<string | null>(null)
  const item = onDesk.find(({ id }) => id === active)
  return (
    <main data-page="ok" className="page pt-16 sm:pt-24">
      <h1 className="text-6xl sm:text-8xl">Hardware</h1>
      <p className="mt-6 max-w-xl text-lg text-soft leading-relaxed">
        {item
          ? `${item.name}: ${item.what}`
          : "The desk I work at. Point at something to see what it is."}
      </p>
      <div className="mt-10">
        <Desk active={active} onPick={setActive} />
      </div>
      <ul className="mt-12 grid gap-3 sm:grid-cols-2">
        {onDesk.map((item) => (
          <li
            key={item.id}
            onPointerEnter={(event) => event.pointerType === "mouse" && setActive(item.id)}
            onPointerLeave={() => setActive(null)}
            data-active={active === item.id}
            className="rounded-3xl border bg-card p-6 transition-colors duration-300 data-[active=true]:border-hi"
          >
            <h2 className="text-2xl">{item.name}</h2>
            <p className="mt-1 text-hi text-sm">{item.what}</p>
            <p className="mt-3 text-soft leading-relaxed">
              {item.text}{" "}
              {item.url && (
                <a href={item.url} className="link text-ink">
                  See it on GitHub
                </a>
              )}
            </p>
          </li>
        ))}
      </ul>
      <h2 className="mt-20 text-3xl">Around it</h2>
      <ul className="mt-5">
        {around.map((item) => (
          <li key={item.id} className="flex justify-between gap-6 border-t py-4 first:border-t-0">
            <span className="font-medium">{item.name}</span>
            <span className="text-right text-soft">{item.what}</span>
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
