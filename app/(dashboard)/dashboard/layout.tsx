import { AppSidebar } from '@/components/nav/sidebar'
import { SidebarInset, SidebarProvider } from '@/components/ui/sidebar'

const DashboardLayout = ({ children }: { children: React.ReactNode }) => {
    return (
        <SidebarProvider style={{ '--sidebar-width': '19rem' } as React.CSSProperties}>
            <AppSidebar />

            <SidebarInset className='flex flex-1 flex-col gap-4 p-4'>{children}</SidebarInset>
        </SidebarProvider>
    )
}

export default DashboardLayout
