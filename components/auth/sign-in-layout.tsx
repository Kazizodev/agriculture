import { type ReactNode } from 'react'

interface SignInLayoutProps {
    children: ReactNode
}

export function SignInLayout({ children }: SignInLayoutProps) {
    return (
        <div className="min-h-screen flex">
            {/* Left side - Sign in form */}
            <div className="flex-1 flex items-center justify-center px-4 sm:px-6 lg:px-8 bg-background">
                <div className="w-full max-w-md">{children}</div>
            </div>

            {/* Right side - Hero section */}
            <div className="hidden lg:flex lg:flex-1 relative overflow-hidden bg-linear-to-br from-emerald-950 via-neutral-950 to-green-950 animate-gradient">
                <div className="flex flex-col justify-center px-12 w-full relative z-10">
                    <div className="space-y-6">
                        <div className="space-y-2">
                            <h1 className="text-4xl font-bold tracking-tight text-white">Agriculture Platform</h1>
                            <p className="text-lg text-neutral-300">Empowering farmers with modern technology and data-driven insights.</p>
                        </div>{' '}
                        <div className="space-y-4 pt-8">
                            <div className="flex items-start gap-4">
                                <div className="rounded-full bg-emerald-600 p-2 shrink-0">
                                    <svg className="h-6 w-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                                    </svg>
                                </div>
                                <div>
                                    <h3 className="font-semibold text-white">Smart Farming</h3>
                                    <p className="text-sm text-neutral-300">Monitor your crops and fields in real-time</p>
                                </div>
                            </div>

                            <div className="flex items-start gap-4">
                                <div className="rounded-full bg-emerald-600 p-2 shrink-0">
                                    <svg className="h-6 w-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                                    </svg>
                                </div>
                                <div>
                                    <h3 className="font-semibold text-white">Weather Insights</h3>
                                    <p className="text-sm text-neutral-300">Get accurate weather forecasts and alerts</p>
                                </div>
                            </div>

                            <div className="flex items-start gap-4">
                                <div className="rounded-full bg-emerald-600 p-2 shrink-0">
                                    <svg className="h-6 w-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path
                                            strokeLinecap="round"
                                            strokeLinejoin="round"
                                            strokeWidth={2}
                                            d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z"
                                        />
                                    </svg>
                                </div>
                                <div>
                                    <h3 className="font-semibold text-white">Analytics Dashboard</h3>
                                    <p className="text-sm text-neutral-300">Track performance and optimize yields</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}
