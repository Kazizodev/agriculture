import Link from 'next/link'
import { ArrowLeft } from 'lucide-react'
import { Button } from '@/components/ui/button'

const DashboardButton = () => {
    return (
        <div>
            <Link href="/dashboard">
                <Button variant="ghost" icon={<ArrowLeft className="size-4" />}>
                    Back to dashboard
                </Button>
            </Link>
        </div>
    )
}

export default DashboardButton
