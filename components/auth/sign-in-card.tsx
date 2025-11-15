'use client'
import Link from 'next/link'
import { MagicLinkForm } from './magic-link-form'
import SocialAuthProviders from './social-auth-buttons'
import Divider from '@/components/ui/extensions/divider'
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card'

export function SignInCard() {
    return (
        <Card className="w-full max-w-md shadow-lg">
            <CardHeader className="space-y-1 text-center">
                <CardTitle className="text-2xl font-bold tracking-tight">Welcome</CardTitle>
                <CardDescription>Sign in or create an account to continue</CardDescription>
            </CardHeader>

            <CardContent className="space-y-4">
                <SocialAuthProviders />

                <Divider text="Or continue with" />

                <MagicLinkForm />
            </CardContent>

            <CardFooter className="flex flex-col space-y-4">
                <div className="text-muted-foreground text-center text-sm">
                    By continuing, you agree to our{' '}
                    <Link href="/terms" className="hover:text-primary underline underline-offset-4">
                        Terms of Service
                    </Link>{' '}
                    and{' '}
                    <Link href="/privacy" className="hover:text-primary underline underline-offset-4">
                        Privacy Policy
                    </Link>
                </div>
            </CardFooter>
        </Card>
    )
}
