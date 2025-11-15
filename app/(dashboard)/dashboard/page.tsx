import Link from 'next/link'
import { Plus, Sprout } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Empty, EmptyContent, EmptyDescription, EmptyHeader, EmptyMedia, EmptyTitle } from '@/components/ui/empty'
import { PageHeader, PageHeaderContent, PageHeaderTitle, PageHeaderDescription, PageHeaderActions } from '@/components/ui/extensions/page-header'

const DashboardPage = () => {
    return (
        <div className="space-y-6 md:space-y-8 lg:space-y-10">
            <PageHeader>
                <PageHeaderContent>
                    <PageHeaderTitle>Your Plantations</PageHeaderTitle>
                    <PageHeaderDescription>Monitor and manage all your agricultural lands in one place</PageHeaderDescription>
                </PageHeaderContent>

                <PageHeaderActions>
                    <Link href="/dashboard/new">
                        <Button icon={<Plus className="size-4" />}>New Plantation</Button>
                    </Link>
                </PageHeaderActions>
            </PageHeader>

            {/* Todo: Have plantations and if no plantations show the empty plantations component */}
            <Empty className="border">
                <EmptyHeader>
                    <EmptyMedia variant="icon">
                        <Sprout />
                    </EmptyMedia>

                    <EmptyTitle>No plantations yet</EmptyTitle>
                    <EmptyDescription>Start by creating your first plantation. You can either draw boundaries on a map or upload a GeoJSON file with your land borders.</EmptyDescription>
                </EmptyHeader>

                <EmptyContent>
                    <Link href="/dashboard/new">
                        <Button variant="outline" icon={<Plus className="size-4" />}>
                            Create First Plantation
                        </Button>
                    </Link>
                </EmptyContent>
            </Empty>
        </div>
    )
}

export default DashboardPage
