import { env } from '@/env'
import { magicLinkClient } from 'better-auth/client/plugins'
import { createAuthClient as createAuthClientMiddleware } from 'better-auth/client'

export const { getSession: getSessionMiddleware } = createAuthClientMiddleware({ baseURL: env.NEXT_PUBLIC_API_URL, plugins: [magicLinkClient()] })
