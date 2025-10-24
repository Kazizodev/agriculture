'use client'
import { toast } from 'sonner'
import { useState } from 'react'
import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'

interface MagicLinkFormProps {
    onSubmit?: (email: string) => Promise<void>
}

export function MagicLinkForm({ onSubmit }: MagicLinkFormProps) {
    const [email, setEmail] = useState('')
    const [isLoading, setIsLoading] = useState(false)
    const [isSuccess, setIsSuccess] = useState(false)

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault()
        if (!email || isLoading) return

        setIsLoading(true)
        try {
            await onSubmit?.(email)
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
                <label htmlFor="email" className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70">
                    Email address
                </label>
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
                        <svg className="mr-2 h-4 w-4 animate-spin" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                        </svg>
                        Sending magic link...
                    </>
                ) : isSuccess ? (
                    <>
                        <svg className="mr-2 h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                        </svg>
                        Check your email!
                    </>
                ) : (
                    'Send magic link'
                )}
            </Button>
        </form>
    )
}
