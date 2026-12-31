import { Link } from "@tanstack/react-router"
import { projects } from "../data/projects"

export function Hero() {
  return (
    <section className="page grid items-center gap-x-12 gap-y-10 pt-14 sm:pt-20 lg:grid-cols-[1fr_20rem] lg:pt-24">
      <div className="order-2 min-w-0 lg:order-1">
        <h1 className="text-[clamp(2.9rem,9.2vw,6.6rem)] leading-[1.02]">
          I build
          <br />
          products<span className="text-hi">.</span>
        </h1>
        <p className="mt-6 max-w-[34rem] text-lg text-soft leading-relaxed sm:text-xl sm:leading-relaxed">
          I'm Felix, co-founder of viral.app in Berlin. I went to business school, taught myself to
          code, and have been building software since.
        </p>
        <ul className="mt-8 flex flex-wrap gap-2" aria-label="Projects">
          {projects
            .filter(({ featured }) => featured)
            .map(({ id, name }) => (
              <li key={id}>
                <Link to="/projects" hash={id} className="button pr-4! pl-2!">
                  <img
                    src={`/screenshots/${id}-icon.webp`}
                    alt=""
                    width={26}
                    height={26}
                    className="rounded-[7px]"
                  />
                  {name}
                </Link>
              </li>
            ))}
        </ul>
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
