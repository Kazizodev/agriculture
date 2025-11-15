import DashboardHeader from '@/components/navigations/dashboard-header'

const DashboardLayout = ({ children }: { children: React.ReactNode }) => {
    return (
        <div className="min-h-dvh">
            {/* Fixed Header */}
            <DashboardHeader />

            <main className="container pt-20">{children}</main>
        </div>
    )
}

export default DashboardLayout
