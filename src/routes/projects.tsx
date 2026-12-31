import { createFileRoute } from "@tanstack/react-router"
import { ArrowUpRight } from "lucide-react"
import { Picture } from "../components/picture"
import { openSource, type Project, projects } from "../data/projects"
import { pageHead } from "../lib/site"

export const Route = createFileRoute("/projects")({
  head: () =>
    pageHead({
      path: "/projects",
      title: "Projects",
      description:
        "The products Felix Vemmer builds: viral.app, BacklinkGPT, Stornokabinen and more.",
    }),
  component: Projects,
})

function Card({ project, large }: { project: Project; large: boolean }) {
  return (
    <a
      id={project.id}
      href={project.url}
      className={`group flex flex-col overflow-hidden rounded-3xl border bg-card shadow-soft transition-colors hover:border-hi ${large ? "md:col-span-2" : ""}`}
    >
      <div className={`overflow-hidden border-b ${large ? "aspect-[2/1]" : "aspect-[8/5]"}`}>
        <Picture
          src={`/screenshots/${project.id}.webp`}
          alt={`Home page of ${project.name}`}
          width={1440}
          height={900}
          loading={large ? "eager" : "lazy"}
          sizes={large ? "(min-width: 1152px) 1090px, 100vw" : "(min-width: 768px) 540px, 100vw"}
          className="h-full w-full object-cover object-top transition-[scale] duration-700 ease-out group-hover:scale-[1.025]"
        />
      </div>
      <div className="flex items-start justify-between gap-6 p-6 sm:p-7">
        <div>
          <h2 className={large ? "text-4xl" : "text-2xl"}>{project.name}</h2>
          <p className="mt-2 max-w-xl text-soft leading-relaxed">{project.text}</p>
        </div>
        <ArrowUpRight size={22} className="mt-1 shrink-0 text-soft group-hover:text-hi" />
      </div>
    </a>
  )
}

function Projects() {
  return (
    <main data-page="ok" className="page pt-16 sm:pt-24">
      <h1 className="text-6xl sm:text-8xl">Projects</h1>
      <p className="mt-6 max-w-xl text-lg text-soft leading-relaxed">
        What I'm building. viral.app gets most of my time.
      </p>
      <div className="mt-12 grid gap-5 md:grid-cols-2">
        {projects.map((project, position) => (
          <Card
            key={project.id}
            project={project}
            // The first one is the main one. The last one fills its row when it would be alone.
            large={position === 0 || (position === projects.length - 1 && position % 2 === 1)}
          />
        ))}
      </div>
      <h2 className="mt-24 text-4xl sm:text-5xl">Open source</h2>
      <ul className="mt-6">
        {openSource.map((repo) => (
          <li key={repo.name} className="border-t first:border-t-0">
            <a
              href={repo.url}
              className="group flex flex-wrap items-baseline justify-between gap-x-8 gap-y-1 py-5"
            >
              <span className="font-mono text-[15px] group-hover:text-hi">{repo.name}</span>
              <span className="text-soft">{repo.text}</span>
            </a>
          </li>
        ))}
      </ul>
    </main>
  )
}
