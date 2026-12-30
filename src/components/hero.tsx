import { ArrowUpRight } from "lucide-react"
import { useEffect, useState } from "react"
import { projects } from "../data/projects"

const INTRO =
  "I'm Felix, co-founder of viral.app in Berlin. I went to business school, taught myself to code, and have been building software since."

const wearable = projects.filter((project) => project.skin)

function Logo({ id }: { id: string }) {
  return (
    <img
      src={`/screenshots/${id}-icon.webp`}
      alt=""
      width={26}
      height={26}
      className="rounded-[7px]"
    />
  )
}

/** The headline, and the switch that dresses the whole page in one of the projects. */
export function Hero() {
  const [picked, setPicked] = useState<string | null>(null)
  const project = wearable.find(({ id }) => id === picked)

  useEffect(() => {
    if (picked) document.documentElement.dataset.skin = picked
    return () => {
      delete document.documentElement.dataset.skin
    }
  }, [picked])

  const chip =
    "flex h-11 items-center gap-2 rounded-full border pr-4 pl-2 font-medium text-[15px] transition-colors hover:border-hi aria-pressed:border-hi aria-pressed:bg-card aria-pressed:shadow-soft"

  return (
    <section className="page grid items-center gap-x-12 gap-y-10 pt-14 sm:pt-20 lg:grid-cols-[1fr_20rem] lg:pt-24">
      <div className="order-2 min-w-0 lg:order-1">
        <h1 className="text-[clamp(2.9rem,9.2vw,6.6rem)] leading-[1.02]">
          I build
          <br />
          <span key={picked} className="rise inline-block">
            {picked === "backlinkgpt" ? (
              <span className="-ml-[0.1em] inline-block bg-hi px-[0.1em] pb-[0.08em] text-on-hi">
                {project?.name}
              </span>
            ) : picked === "stornokabinen" ? (
              <span className="text-[0.86em] text-hi">{project?.name}</span>
            ) : (
              <>
                {project?.name ?? "products"}
                <span className="text-hi">.</span>
              </>
            )}
          </span>
        </h1>
        <p
          aria-live="polite"
          className="mt-6 max-w-[34rem] text-lg text-soft leading-relaxed sm:min-h-[5.6rem] sm:text-xl sm:leading-relaxed"
        >
          {project?.skin?.intro ?? INTRO}{" "}
          {project && (
            <a href={project.url} className="link inline-flex items-center text-ink">
              Visit {project.name}
              <ArrowUpRight size={18} />
            </a>
          )}
        </p>
        {/* biome-ignore lint/a11y/useSemanticElements: a fieldset would bring its own box */}
        <div className="mt-6 flex flex-wrap gap-2" role="group" aria-label="Show the site as">
          <button
            type="button"
            aria-pressed={!picked}
            onClick={() => setPicked(null)}
            className={chip}
          >
            <img
              src="/felix-96.webp"
              alt=""
              width={26}
              height={26}
              className="rounded-full bg-white"
            />
            Felix
          </button>
          {wearable.map(({ id, name }) => (
            <button
              type="button"
              key={id}
              aria-pressed={picked === id}
              onClick={() => setPicked(id)}
              className={chip}
            >
              <Logo id={id} />
              {name}
            </button>
          ))}
        </div>
      </div>
      <img
        src="/felix.webp"
        alt="Felix Vemmer"
        width={640}
        height={640}
        fetchPriority="high"
        className="order-1 size-36 rounded-full bg-white shadow-soft sm:size-48 lg:order-2 lg:size-80"
      />
    </section>
  )
}
