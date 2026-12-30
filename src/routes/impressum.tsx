import { createFileRoute } from "@tanstack/react-router"
import { IMPRESSUM_ADDRESS } from "../data/legal"
import { pageHead, SITE } from "../lib/site"

export const Route = createFileRoute("/impressum")({
  head: () => pageHead({ path: "/impressum", title: "Impressum", noindex: true }),
  component: Impressum,
})

function Impressum() {
  return (
    <main data-page="ok" className="page pt-16 sm:pt-24" lang="de">
      <h1 className="text-5xl sm:text-7xl">Impressum</h1>
      <div className="prose mt-10 max-w-[42rem]">
        <h2>Angaben gemäß § 5 DDG</h2>
        <address className="not-italic">
          {[SITE.name, ...IMPRESSUM_ADDRESS].map((line) => (
            <span key={line} className="block">
              {line}
            </span>
          ))}
        </address>
        <h2>Kontakt</h2>
        <p>
          E-Mail: <a href={`mailto:${SITE.email}`}>{SITE.email}</a>
        </p>
        <h2>Verantwortlich für den Inhalt</h2>
        <p>{SITE.name}, Anschrift wie oben</p>
      </div>
    </main>
  )
}
