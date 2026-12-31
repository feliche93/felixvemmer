import { createCsrfMiddleware, createServerOnlyFn, createStart } from "@tanstack/react-start"
import { env } from "./server/env.server"

const isOurs = createServerOnlyFn((origin: string) => origin === env().BASE_URL)

/**
 * Start's own check compares with the address the server sees, which is http behind the proxy. That
 * locks out browsers that send no `Sec-Fetch-Site` (Safari before 16.4). Compare with ours instead.
 */
const csrf = createCsrfMiddleware({
  filter: ({ handlerType }) => handlerType === "serverFn",
  origin: (origin) => isOurs(origin),
  referer: (referer) => URL.canParse(referer) && isOurs(new URL(referer).origin),
})

export const startInstance = createStart(() => ({ requestMiddleware: [csrf] }))
