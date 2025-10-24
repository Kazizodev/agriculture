'use client'
import Link from 'next/link'
import { toast } from 'sonner'
import { useState } from 'react'
import { authClient } from '@/lib/auth'
import { MagicLinkForm } from './magic-link-form'
import { ProviderButton } from './provider-button'
import Divider from '@/components/ui/extensions/divider'
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card'

export function SignInCard() {
    const [isLoading, setIsLoading] = useState(false)
    const [loadingProvider, setLoadingProvider] = useState<'google' | 'github' | 'apple' | null>(null)

    const handleProviderSignIn = async (provider: 'google' | 'github' | 'apple') => {
        setIsLoading(true)
        setLoadingProvider(provider)
        try {
            const { error } = await authClient.signIn.social({ provider, callbackURL: '/dashboard' })
            if (error) throw error
        } catch {
            toast.error(`Unable to sign in with ${provider}. Please try again.`)
            setIsLoading(false)
            setLoadingProvider(null)
        }
    }

    const handleMagicLinkSignIn = async (email: string) => {
        const { error } = await authClient.signIn.magicLink({ email, callbackURL: '/dashboard' })
        if (error) throw error
    }

    return (
        <Card className="w-full max-w-md shadow-lg">
            <CardHeader className="space-y-1 text-center">
                <CardTitle className="text-2xl font-bold tracking-tight">Welcome</CardTitle>
                <CardDescription>Sign in or create an account to continue</CardDescription>
            </CardHeader>

            <CardContent className="space-y-4">
                <div className="grid gap-3">
                    <ProviderButton provider="google" isLoading={isLoading} loadingProvider={loadingProvider} onClick={() => handleProviderSignIn('google')} />
                    <ProviderButton provider="github" isLoading={isLoading} loadingProvider={loadingProvider} onClick={() => handleProviderSignIn('github')} />
                    <ProviderButton provider="apple" isLoading={isLoading} loadingProvider={loadingProvider} onClick={() => handleProviderSignIn('apple')} />
                </div>

                <Divider text="Or continue with" />

                <MagicLinkForm onSubmit={handleMagicLinkSignIn} />
            </CardContent>

            <CardFooter className="flex flex-col space-y-4">
                <div className="text-center text-sm text-muted-foreground">
                    By continuing, you agree to our{' '}
                    <Link href="/terms" className="underline underline-offset-4 hover:text-primary">
                        Terms of Service
                    </Link>{' '}
                    and{' '}
                    <Link href="/privacy" className="underline underline-offset-4 hover:text-primary">
                        Privacy Policy
                    </Link>
                </div>
            </CardFooter>
        </Card>
    )
}
