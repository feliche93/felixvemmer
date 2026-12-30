import { createFileRoute, Link } from "@tanstack/react-router"
import { pageHead, SITE } from "../lib/site"

export const Route = createFileRoute("/about")({
  head: () =>
    pageHead({
      path: "/about",
      title: "About",
      description:
        "Felix Vemmer is a self-taught developer with a business degree, and co-founder of viral.app in Berlin.",
    }),
  component: About,
})

const QUOTES = [
  {
    text: "Felix's broad tech knowledge and business acumen make him an invaluable asset. I highly recommend him for his ability to merge technology and business insights to deliver real value.",
    name: "Perjan Duro",
    role: "Co-founder of MoneyCoach",
    photo: "/people/perjan_duro.webp",
    url: "https://www.linkedin.com/in/perjanduro/",
  },
  {
    text: "Many thanks for your detailed and informed advice on choosing a tech stack for our health startup. The level of detail in your assessment was unexpected and highly appreciated.",
    name: "Daniel Biene",
    role: "Digital entrepreneur",
    photo: "/people/daniel_biene.webp",
    url: "https://www.linkedin.com/in/danielbiene/",
  },
  {
    text: "What stood out was Felix's understanding of my workflow and needs. The prototype's value for money is impressive, and I look forward to future projects with him.",
    name: "Julian Richter",
    role: "Founder of DezentralizedFinance.com",
    photo: "/people/julian_richter.webp",
    url: "https://www.linkedin.com/in/richter-julian/",
  },
]

function About() {
  return (
    <main data-page="ok" className="page pt-16 sm:pt-24">
      <h1 className="max-w-4xl text-[clamp(2.7rem,7.4vw,5.6rem)] leading-[1.04]">
        Business degree. Self-taught developer<span className="text-hi">.</span>
      </h1>
      <div className="prose mt-12 max-w-[42rem]">
        <p>
          I'm Felix. I live in Berlin and build software products. Most of my time goes into{" "}
          <a href="https://viral.app">viral.app</a>, where I'm the co-founder who builds the
          product.
        </p>
        <p>
          I never studied computer science. I have a CEMS Master's in International Management, and
          I learned Python because I wanted to scrape data and train models on it. That turned into
          a job as a data engineer.
        </p>
        <p>
          Then Web3 made me curious about building whole products. I went from Flask to Django to
          Vue to Next.js, worked as a freelancer for a while, and kept starting things of my own.
          You can see what became of them under <Link to="/projects">Projects</Link>.
        </p>
        <p>
          I write down what I learn along the way in <Link to="/blog">my blog</Link>. If you want to
          talk about any of it, <a href={`mailto:${SITE.email}`}>send me an email</a> or a message{" "}
          <a href={SITE.links.x}>on X</a>.
        </p>
      </div>
      <h2 className="mt-24 text-4xl">From people I've worked with</h2>
      <ul className="mt-8 grid gap-4 md:grid-cols-3">
        {QUOTES.map((quote) => (
          <li key={quote.name} className="flex flex-col rounded-3xl border bg-card p-6">
            <blockquote className="leading-relaxed">“{quote.text}”</blockquote>
            <a href={quote.url} className="mt-auto flex items-center gap-3 pt-6">
              <img
                src={quote.photo}
                alt=""
                width={42}
                height={42}
                loading="lazy"
                className="size-[42px] rounded-full object-cover"
              />
              <span className="text-sm">
                <span className="block font-medium">{quote.name}</span>
                <span className="text-soft">{quote.role}</span>
              </span>
            </a>
          </li>
        ))}
      </ul>
    </main>
  )
}
