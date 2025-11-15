'use client'
import z from 'zod'
import Link from 'next/link'
import { toast } from 'sonner'
import { Save } from 'lucide-react'
import { Input } from '@/components/ui/input'
import { useForm } from '@tanstack/react-form'
import { Button } from '@/components/ui/button'
import Required from '@/components/ui/extensions/required'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Field, FieldDescription, FieldError, FieldGroup, FieldLabel } from '@/components/ui/field'

const formSchema = z.object({
    name: z.string().min(5, 'Name must be at least 5 characters.').max(50, 'Name must be at most 50 characters.'),
    location: z.string().min(5, 'Location must be at least 5 characters.').max(100, 'Location must be at most 100 characters.'),
    cropType: z.string().min(3, 'Crop Type must be at least 3 characters.').max(50, 'Crop Type must be at most 50 characters.'),
    area: z.number().min(0.1, 'Estimated Area must be at least 0.1 hectares.').max(10000, 'Estimated Area must be at most 10,000 hectares.'),
})

const PlantationForm = () => {
    const form = useForm({
        defaultValues: { name: '', location: '', cropType: '', area: 0 },

        validators: { onSubmit: formSchema },

        onSubmit: async ({ value }) => {
            toast.info('You submitted the following values:', {
                description: (
                    <pre className="bg-code text-code-foreground mt-2 w-[320px] overflow-x-auto rounded-md p-4">
                        <code>{JSON.stringify(value, null, 2)}</code>
                    </pre>
                ),
                position: 'bottom-right',
                classNames: { content: 'flex flex-col gap-2' },
                style: { '--border-radius': 'calc(var(--radius)  + 4px)' } as React.CSSProperties,
            })
        },
    })

    return (
        <form
            onSubmit={e => {
                e.preventDefault()
                form.handleSubmit()
            }}
            className="space-y-8"
            id="plantation-creation-form">
            <Card>
                <CardHeader>
                    <CardTitle>Plantation Details</CardTitle>
                    <CardDescription>Basic information about your plantation</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                    <FieldGroup>
                        <form.Field
                            name="name"
                            children={field => {
                                const isInvalid = field.state.meta.isTouched && !field.state.meta.isValid
                                return (
                                    <Field data-invalid={isInvalid}>
                                        <FieldLabel htmlFor={field.name}>
                                            Plantation Name <Required />
                                        </FieldLabel>
                                        <Input
                                            id={field.name}
                                            name={field.name}
                                            autoComplete="off"
                                            aria-invalid={isInvalid}
                                            value={field.state.value}
                                            onBlur={field.handleBlur}
                                            placeholder="e.g., North Field"
                                            onChange={e => field.handleChange(e.target.value)}
                                        />
                                        {isInvalid ? <FieldError errors={field.state.meta.errors} /> : <FieldDescription>Provide a concise title for your plantation.</FieldDescription>}
                                    </Field>
                                )
                            }}
                        />

                        <form.Field
                            name="location"
                            children={field => {
                                const isInvalid = field.state.meta.isTouched && !field.state.meta.isValid
                                return (
                                    <Field data-invalid={isInvalid}>
                                        <FieldLabel htmlFor={field.name}>
                                            Location <Required />
                                        </FieldLabel>
                                        <Input
                                            id={field.name}
                                            name={field.name}
                                            autoComplete="off"
                                            aria-invalid={isInvalid}
                                            value={field.state.value}
                                            onBlur={field.handleBlur}
                                            placeholder="e.g., Valley Region"
                                            onChange={e => field.handleChange(e.target.value)}
                                        />
                                        {isInvalid ? <FieldError errors={field.state.meta.errors} /> : <FieldDescription>Specify the geographical location of the plantation.</FieldDescription>}
                                    </Field>
                                )
                            }}
                        />

                        <form.Field
                            name="cropType"
                            children={field => {
                                const isInvalid = field.state.meta.isTouched && !field.state.meta.isValid
                                return (
                                    <Field data-invalid={isInvalid}>
                                        <FieldLabel htmlFor={field.name}>
                                            Crop Type <Required />
                                        </FieldLabel>
                                        <Input
                                            id={field.name}
                                            name={field.name}
                                            autoComplete="off"
                                            aria-invalid={isInvalid}
                                            value={field.state.value}
                                            onBlur={field.handleBlur}
                                            placeholder="e.g., Corn"
                                            onChange={e => field.handleChange(e.target.value)}
                                        />
                                        {isInvalid ? <FieldError errors={field.state.meta.errors} /> : <FieldDescription>Indicate the primary crop cultivated in this plantation.</FieldDescription>}
                                    </Field>
                                )
                            }}
                        />

                        <form.Field
                            name="area"
                            children={field => {
                                const isInvalid = field.state.meta.isTouched && !field.state.meta.isValid
                                return (
                                    <Field data-invalid={isInvalid}>
                                        <FieldLabel htmlFor={field.name}>
                                            Estimated Area (hectares) <Required />
                                        </FieldLabel>
                                        <Input
                                            type="number"
                                            id={field.name}
                                            name={field.name}
                                            autoComplete="off"
                                            aria-invalid={isInvalid}
                                            value={field.state.value || ''}
                                            onBlur={field.handleBlur}
                                            placeholder="e.g., 150"
                                            onChange={e => field.handleChange(e.target.value ? parseFloat(e.target.value) : 0)}
                                        />
                                        {isInvalid ? <FieldError errors={field.state.meta.errors} /> : <FieldDescription>Provide the estimated size of the plantation in hectares.</FieldDescription>}
                                    </Field>
                                )
                            }}
                        />
                    </FieldGroup>
                </CardContent>
            </Card>

            <div className="flex justify-end gap-4">
                <Link href="/dashboard">
                    <Button type="button" variant="outline">
                        Cancel
                    </Button>
                </Link>

                <Button form="plantation-creation-form" type="submit" icon={<Save className="size-4" />} loading={form.state.isSubmitting}>
                    Create Plantation
                </Button>
            </div>
        </form>
    )
}

export default PlantationForm
