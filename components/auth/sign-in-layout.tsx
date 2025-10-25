export function SignInLayout({ children }: { children: React.ReactNode }) {
    return (
        <div className="flex min-h-screen">
            {/* Left side - Sign in form */}
            <div className="bg-background flex flex-1 items-center justify-center px-4 sm:px-6 lg:px-8">
                <div className="w-full max-w-md">{children}</div>
            </div>

            {/* Right side - Hero section */}
            <div className="animate-gradient relative hidden overflow-hidden bg-linear-to-br from-emerald-200 via-neutral-100 to-green-200 lg:flex lg:flex-1 dark:from-emerald-800 dark:via-neutral-800 dark:to-green-800">
                {/* subtle overlay that will breathe (animate opacity) to create a visible pulse per theme */}
                <div className="overlay-breath pointer-events-none absolute inset-0 bg-black/10 dark:bg-white/5" />
                <div className="relative z-10 flex w-full flex-col justify-center px-12">
                    <div className="space-y-6">
                        <div className="space-y-2">
                            <h1 className="text-4xl font-bold tracking-tight text-neutral-900 dark:text-white">Agriculture Platform</h1>
                            <p className="text-lg text-neutral-700 dark:text-neutral-300">Empowering farmers with modern technology and data-driven insights.</p>
                        </div>
                        <div className="space-y-4 pt-8">
                            <div className="flex items-start gap-4">
                                <div className="shrink-0 rounded-full bg-emerald-300 p-2 dark:bg-emerald-600">
                                    <svg className="h-6 w-6 text-emerald-900 dark:text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                                    </svg>
                                </div>
                                <div>
                                    <h3 className="font-semibold text-neutral-900 dark:text-white">Smart Farming</h3>
                                    <p className="text-sm text-neutral-700 dark:text-neutral-300">Monitor your crops and fields in real-time</p>
                                </div>
                            </div>

                            <div className="flex items-start gap-4">
                                <div className="shrink-0 rounded-full bg-emerald-300 p-2 dark:bg-emerald-600">
                                    <svg className="h-6 w-6 text-emerald-900 dark:text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                                    </svg>
                                </div>
                                <div>
                                    <h3 className="font-semibold text-neutral-900 dark:text-white">Weather Insights</h3>
                                    <p className="text-sm text-neutral-700 dark:text-neutral-300">Get accurate weather forecasts and alerts</p>
                                </div>
                            </div>

                            <div className="flex items-start gap-4">
                                <div className="shrink-0 rounded-full bg-emerald-300 p-2 dark:bg-emerald-600">
                                    <svg className="h-6 w-6 text-emerald-900 dark:text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path
                                            strokeLinecap="round"
                                            strokeLinejoin="round"
                                            strokeWidth={2}
                                            d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z"
                                        />
                                    </svg>
                                </div>
                                <div>
                                    <h3 className="font-semibold text-neutral-900 dark:text-white">Analytics Dashboard</h3>
                                    <p className="text-sm text-neutral-700 dark:text-neutral-300">Track performance and optimize yields</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}
