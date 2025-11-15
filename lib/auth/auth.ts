import { env } from '@/env'
import { createAuthClient } from 'better-auth/react'
import { magicLinkClient, organizationClient } from 'better-auth/client/plugins'

export const authClient = createAuthClient({
    baseURL: env.NEXT_PUBLIC_API_URL,
    plugins: [magicLinkClient(), organizationClient()],
})
