import { ComponentProps, ElementType } from 'react'
import { AppleIcon, GitHubIcon, GoogleIcon } from '@/components/ui/o-auth-icons'

export const SUPPORTED_OAUTH_PROVIDERS = ['apple', 'google', 'github'] as const
export type SupportedOAuthProvider = (typeof SUPPORTED_OAUTH_PROVIDERS)[number]

export const SUPPORTED_OAUTH_PROVIDER_DETAILS: Record<SupportedOAuthProvider, { name: string; Icon: ElementType<ComponentProps<'svg'>> }> = {
    apple: { name: 'Apple', Icon: AppleIcon },
    google: { name: 'Google', Icon: GoogleIcon },
    github: { name: 'GitHub', Icon: GitHubIcon },
}
