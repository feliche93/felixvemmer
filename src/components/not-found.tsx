import { Link } from "@tanstack/react-router"

export function NotFound() {
  return (
    <main className="page pt-24">
      <h1 className="text-6xl sm:text-7xl">Nothing here.</h1>
      <p className="mt-5 max-w-md text-lg text-soft">
        This page doesn't exist, or it moved when I rebuilt the site.
      </p>
      <Link to="/blog" className="button primary mt-7">
        See all posts
      </Link>
    </main>
  )
}

export function Crashed() {
  return (
    <main className="page pt-24">
      <h1 className="text-6xl sm:text-7xl">That broke.</h1>
      <p className="mt-5 max-w-md text-lg text-soft">
        The page couldn't be shown. Loading it again usually helps.
      </p>
      <button
        type="button"
        className="button primary mt-7"
        onClick={() => window.location.reload()}
      >
        Load again
      </button>
    </main>
  )
}
