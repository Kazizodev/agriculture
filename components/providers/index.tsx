import { Toaster } from '../ui/sonner'
import { ThemeProvider } from './theme-provider'

const Providers = ({ children }: { children: React.ReactNode }) => {
    return (
        <>
            <ThemeProvider attribute="class" defaultTheme="light">
                {children}
            </ThemeProvider>
            <Toaster richColors />
        </>
    )
}

export default Providers
