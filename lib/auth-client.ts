import { createAuthClient } from "better-auth/react"
import { inferAdditionalFields } from "better-auth/client/plugins"
import type { auth } from "@/lib/auth"
export const authClient = createAuthClient({
  /** The base URL of the server (optional if you're using the same domain) */
  /* baseURL: process.env.BETTER_AUTH_URL, */
  // lets the client type-check additional user fields (role) from lib/auth.ts
  plugins: [inferAdditionalFields<typeof auth>()],
})

export const { signIn, signUp, signOut, useSession } = authClient
