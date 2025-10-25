import { z } from 'zod'
import { createEnv } from '@t3-oss/env-nextjs'

export const env = createEnv({
    server: {
        NODE_ENV: z.string().min(1),
    },
    client: {
        NEXT_PUBLIC_BASE_URL: z.string().min(1),
        NEXT_PUBLIC_API_URL: z.string().min(1),
    },

    runtimeEnv: {
        NODE_ENV: process.env.NODE_ENV,
        NEXT_PUBLIC_API_URL: process.env.NEXT_PUBLIC_API_URL,
        NEXT_PUBLIC_BASE_URL: process.env.NEXT_PUBLIC_BASE_URL,
    },
})
