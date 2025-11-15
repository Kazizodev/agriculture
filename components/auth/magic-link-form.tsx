'use client'
import { toast } from 'sonner'
import { useState } from 'react'
import { authClient } from '@/lib/auth/auth'
import { Input } from '@/components/ui/input'
import { Check, Loader2 } from 'lucide-react'
import { Label } from '@/components/ui/label'
import { Button } from '@/components/ui/button'

export function MagicLinkForm() {
    const [email, setEmail] = useState('')
    const [isLoading, setIsLoading] = useState(false)
    const [isSuccess, setIsSuccess] = useState(false)

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault()
        if (!email || isLoading) return

        setIsLoading(true)
        try {
            const { error } = await authClient.signIn.magicLink({ email, callbackURL: 'http://localhost:3000/dashboard/farmId' })
            if (error) throw error
            setIsSuccess(true)
            toast.success('Magic link sent!', { description: 'Check your email for the sign-in link.' })
        } catch {
            toast.error('Failed to send magic link', { description: 'Please try again or use another sign-in method.' })
        } finally {
            setIsLoading(false)
        }
    }

    return (
        <form onSubmit={handleSubmit} className="space-y-4">
            <div className="space-y-2">
                <Label htmlFor="email">Email address</Label>
                <Input
                    required
                    id="email"
                    type="email"
                    name="email"
                    value={email}
                    className="w-full"
                    autoComplete="email"
                    disabled={isLoading}
                    placeholder="you@example.com"
                    onChange={e => setEmail(e.target.value)}
                />
            </div>

            <Button type="submit" className="w-full" disabled={isLoading || isSuccess}>
                {isLoading ? (
                    <>
                        <Loader2 className="mr-2 size-4 animate-spin" />
                        Sending magic link...
                    </>
                ) : isSuccess ? (
                    <>
                        <Check className="mr-2 size-4" />
                        Check your email!
                    </>
                ) : (
                    'Send magic link'
                )}
            </Button>
        </form>
    )
}
