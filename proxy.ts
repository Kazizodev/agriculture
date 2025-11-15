import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'
import { ResponseContext } from 'better-auth/react'
import { getSessionMiddleware } from '@/lib/auth/auth-middleware'

const ROUTES = { DASHBOARD: '/dashboard', ONBOARDING: '/onboarding', AUTH: '/sign-in' } as const

// ? We check for valid session, if so we allow access to protected routes
export async function proxy(request: NextRequest) {
    const pathname = request.nextUrl.pathname
    if (!pathname.startsWith(ROUTES.DASHBOARD) && !pathname.startsWith(ROUTES.ONBOARDING) && !pathname.startsWith(ROUTES.AUTH)) return NextResponse.next()

    let sessionResponse: ResponseContext | undefined
    const { data: userInfo } = await getSessionMiddleware({ fetchOptions: { headers: request.headers, onResponse: ctx => (sessionResponse = ctx) } })
    const isAuth = !!userInfo
    if (!isAuth) {
        if (pathname.startsWith(ROUTES.AUTH)) return NextResponse.next()
        else return NextResponse.redirect(new URL('/sign-in', request.url))
    }

    let response: NextResponse
    response = NextResponse.next()
    if (pathname.startsWith(ROUTES.AUTH) && isAuth) response = NextResponse.redirect(new URL('/dashboard', request.url))

    const cookies = sessionResponse?.response.headers.getSetCookie()
    cookies?.forEach(cookie => response.headers.append('Set-Cookie', cookie))

    return response
}

// See "Matching Paths" below to learn more
export const config = { matcher: ['/((?!api|_next/static|_next/image|favicon.ico).*)'] }
