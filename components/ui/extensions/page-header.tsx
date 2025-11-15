import * as React from 'react'
import { cn } from '@/lib/utils'
import { Slot } from '@radix-ui/react-slot'
import { cva, type VariantProps } from 'class-variance-authority'

const pageHeaderVariants = cva('flex flex-wrap items-center justify-between gap-4', {
    variants: {
        spacing: {
            default: 'mb-6',
            compact: 'mb-4',
            relaxed: 'mb-8',
            none: '',
        },
    },
    defaultVariants: {
        spacing: 'default',
    },
})

export interface PageHeaderProps extends React.HTMLAttributes<HTMLDivElement>, VariantProps<typeof pageHeaderVariants> {
    asChild?: boolean
}

const PageHeader = React.forwardRef<HTMLDivElement, PageHeaderProps>(({ className, spacing, asChild = false, ...props }, ref) => {
    const Comp = asChild ? Slot : 'div'
    return <Comp ref={ref} className={cn(pageHeaderVariants({ spacing, className }))} {...props} />
})
PageHeader.displayName = 'PageHeader'

const PageHeaderContent = React.forwardRef<HTMLDivElement, React.HTMLAttributes<HTMLDivElement>>(({ className, ...props }, ref) => (
    <div ref={ref} className={cn('flex flex-col gap-1', className)} {...props} />
))
PageHeaderContent.displayName = 'PageHeaderContent'

const PageHeaderTitle = React.forwardRef<HTMLHeadingElement, React.HTMLAttributes<HTMLHeadingElement>>(({ className, ...props }, ref) => (
    <h1 ref={ref} className={cn('text-3xl font-bold tracking-tight', className)} {...props} />
))
PageHeaderTitle.displayName = 'PageHeaderTitle'

const PageHeaderDescription = React.forwardRef<HTMLParagraphElement, React.HTMLAttributes<HTMLParagraphElement>>(({ className, ...props }, ref) => (
    <p ref={ref} className={cn('text-muted-foreground', className)} {...props} />
))
PageHeaderDescription.displayName = 'PageHeaderDescription'

const PageHeaderActions = React.forwardRef<HTMLDivElement, React.HTMLAttributes<HTMLDivElement>>(({ className, ...props }, ref) => (
    <div ref={ref} className={cn('flex items-center gap-2', className)} {...props} />
))
PageHeaderActions.displayName = 'PageHeaderActions'

export { PageHeader, PageHeaderContent, PageHeaderTitle, PageHeaderDescription, PageHeaderActions }
