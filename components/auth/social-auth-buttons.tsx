import { toast } from 'sonner'
import { authClient } from '@/lib/auth/auth'
import { Button } from '@/components/ui/button'
import { useState, type ComponentProps } from 'react'
import { SUPPORTED_OAUTH_PROVIDER_DETAILS, SUPPORTED_OAUTH_PROVIDERS, SupportedOAuthProvider } from '@/lib/auth/o-auth-providers'

const SocialAuthProviders = ({ ...props }: ComponentProps<typeof Button>) => {
    const [isLoading, setIsLoading] = useState(false)
    const [loadingProvider, setLoadingProvider] = useState<SupportedOAuthProvider | null>(null)

    const handleProviderSignIn = async (provider: SupportedOAuthProvider) => {
        setIsLoading(true)
        setLoadingProvider(provider)
        try {
            const { error } = await authClient.signIn.social({ provider, callbackURL: 'http://localhost:3000/dashboard' })
            if (error) throw error
        } catch {
            toast.error(`Unable to sign in with ${provider}. Please try again.`)
            setIsLoading(false)
            setLoadingProvider(null)
        }
    }

    return (
        <div className="space-y-3">
            {SUPPORTED_OAUTH_PROVIDERS.map(provider => {
                const Icon = SUPPORTED_OAUTH_PROVIDER_DETAILS[provider].Icon
                const isThisProviderLoading = isLoading && loadingProvider === provider

                return (
                    <Button
                        key={provider}
                        icon={<Icon />}
                        variant="outline"
                        disabled={isLoading}
                        loading={isThisProviderLoading}
                        className="flex w-full items-center gap-2"
                        onClick={() => handleProviderSignIn(provider)}
                        {...props}>
                        {SUPPORTED_OAUTH_PROVIDER_DETAILS[provider].name}
                    </Button>
                )
            })}
        </div>
    )
}

export default SocialAuthProviders
