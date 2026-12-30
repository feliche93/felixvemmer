import { Moon, Sun } from "lucide-react"

const KEY = "theme"

/** Runs before the first paint, so a dark page never flashes white. */
export const THEME_SCRIPT = `try{var t=localStorage.getItem("${KEY}");if(t?t==="dark":matchMedia("(prefers-color-scheme: dark)").matches)document.documentElement.classList.add("dark")}catch{}`

export function toggleTheme() {
  const dark = document.documentElement.classList.toggle("dark")
  try {
    localStorage.setItem(KEY, dark ? "dark" : "light")
  } catch {
    // Private windows: the choice lasts until the page is closed.
  }
}

export function ThemeButton() {
  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label="Switch between light and dark"
      className="grid size-9 place-items-center rounded-full text-soft hover:text-ink"
    >
      <Sun size={17} className="dark:hidden" />
      <Moon size={17} className="hidden dark:block" />
    </button>
  )
}
