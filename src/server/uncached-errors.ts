import { definePlugin } from "nitro"

/**
 * The cache rules in vite.config.ts apply to every answer under a path, errors included. Without
 * this, a browser that asks for a file of another deploy would keep the 404 for a year.
 */
export default definePlugin((nitroApp) => {
  nitroApp.hooks.hook("response", (response) => {
    if (response.status >= 400) response.headers.set("cache-control", "no-store")
  })
})
