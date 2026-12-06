import { createAuthClient } from 'better-auth/react'

// Same origin as the app, so no baseURL is necessary.
export const authClient = createAuthClient()
