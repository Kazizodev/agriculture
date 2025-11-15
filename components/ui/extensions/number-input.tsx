import { cn } from '@/lib/utils'
import { type ComponentProps } from 'react'
import { Input } from '@/components/ui/input'

interface NumberInputProps extends Omit<ComponentProps<typeof Input>, 'type' | 'onChange' | 'value'> {
    onChange: (value: number | null) => void
    value: undefined | null | number
}

export const NumberInput = ({ onChange, value, ...props }: NumberInputProps) => {
    return (
        <Input
            {...props}
            type="number"
            value={value ?? ''}
            onChange={e => {
                const number = e.target.valueAsNumber
                onChange(isNaN(number) ? null : number)
            }}
        />
    )
}

export const InputGroupNumberInput = ({ className, ...props }: React.ComponentProps<typeof NumberInput>) => {
    return <NumberInput data-slot="input-group-control" className={cn('flex-1 rounded-none border-0 bg-transparent shadow-none focus-visible:ring-0 dark:bg-transparent', className)} {...props} />
}
