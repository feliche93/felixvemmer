import { Link } from "@tanstack/react-router"
import { SITE } from "../lib/site"

export function Footer() {
  return (
    <footer className="page mt-28 pb-10">
      <div className="border-t pt-12">
        <p className="font-display text-4xl tracking-tight sm:text-5xl">Say hi.</p>
        <p className="mt-3 max-w-md text-soft">
          Questions, ideas or a project you want to talk about: I read every email.
        </p>
        <div className="mt-6 flex flex-wrap gap-2.5">
          <a className="button primary" href={`mailto:${SITE.email}`}>
            {SITE.email}
          </a>
          <a className="button" href={SITE.links.x}>
            X
          </a>
          <a className="button" href={SITE.links.linkedin}>
            LinkedIn
          </a>
          <a className="button" href={SITE.links.github}>
            GitHub
          </a>
        </div>
        <div className="mt-16 flex flex-wrap gap-x-6 gap-y-2 text-sm text-soft">
          <span className="mr-auto">Built in Berlin</span>
          <a href="/feed.xml" className="hover:text-ink">
            RSS
          </a>
          <Link to="/account" className="hover:text-ink">
            Account
          </Link>
          <Link to="/impressum" className="hover:text-ink">
            Impressum
          </Link>
          <Link to="/privacy" className="hover:text-ink">
            Privacy
          </Link>
        </div>
      </div>
    </footer>
  )
}
