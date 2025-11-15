'use client'
import Link from 'next/link'
import { getInitials } from '@/lib/utils'
import { useRouter } from 'next/navigation'
import { authClient } from '@/lib/auth/auth'
import { Button } from '@/components/ui/button'
import { LogOut, Sprout, UserIcon } from 'lucide-react'
import { Avatar, AvatarFallback } from '@/components/ui/avatar'
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuLabel, DropdownMenuSeparator, DropdownMenuTrigger } from '@/components/ui/dropdown-menu'

const DashboardHeader = () => {
    const router = useRouter()
    const user = { name: 'Hamza Hajar', email: 'hamza.hajar@example.com' }

    const handleSignOut = async () => await authClient.signOut({ fetchOptions: { onSuccess: () => router.push('/sign-in') } })

    return (
        <header className="bg-card/50 sticky top-0 z-10 border-b backdrop-blur-sm">
            <div className="container mx-auto flex items-center justify-between px-4 py-4 lg:px-8">
                <Link href="/dashboard" className="flex items-center gap-3">
                    <div className="bg-primary/10 rounded-lg p-2">
                        <Sprout className="text-primary size-6" />
                    </div>
                    <div>
                        <h1 className="text-xl font-semibold">FarmKeeper</h1>
                        <p className="text-muted-foreground text-xs">Plantation Management</p>
                    </div>
                </Link>

                <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                        <Button variant="ghost" className="hover:bg-primary/50 relative size-10 rounded-full">
                            <Avatar>
                                <AvatarFallback className="bg-primary text-primary-foreground">{getInitials(user.name)}</AvatarFallback>
                            </Avatar>
                        </Button>
                    </DropdownMenuTrigger>

                    <DropdownMenuContent className="w-56" align="end">
                        <DropdownMenuLabel>
                            <div className="flex flex-col space-y-1">
                                <p className="text-sm font-medium">{user.name}</p>
                                <p className="text-muted-foreground text-xs">{user.email}</p>
                            </div>
                        </DropdownMenuLabel>
                        <DropdownMenuSeparator />
                        <DropdownMenuItem disabled>
                            <UserIcon className="mr-2 size-4" />
                            Profile
                        </DropdownMenuItem>
                        <DropdownMenuItem onClick={handleSignOut}>
                            <LogOut className="mr-2 size-4" />
                            Sign out
                        </DropdownMenuItem>
                    </DropdownMenuContent>
                </DropdownMenu>
            </div>
        </header>
    )
}

export default DashboardHeader
