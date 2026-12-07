import { zodResolver } from "@hookform/resolvers/zod"
import { SearchIcon } from "lucide-react"
import { useForm } from "react-hook-form"
import { z } from "zod"

import { Button } from "@/components/ui/button"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Field, FieldError, FieldLabel } from "@/components/ui/field"
import { Input } from "@/components/ui/input"

const lookupSchema = z.object({
  email: z.email("Enter a valid email address."),
})
type LookupForm = z.infer<typeof lookupSchema>

export function OrderLookupForm({
  defaultEmail,
  onSubmit,
}: {
  defaultEmail: string
  onSubmit: (email: string) => void
}) {
  const form = useForm<LookupForm>({
    resolver: zodResolver(lookupSchema),
    defaultValues: { email: defaultEmail },
  })
  const { errors } = form.formState

  return (
    <Card>
      <CardHeader>
        <CardTitle>Find orders</CardTitle>
        <CardDescription>
          Try alice@example.com or sean@example.ie.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <form
          noValidate
          onSubmit={form.handleSubmit((values) =>
            onSubmit(values.email.trim().toLowerCase())
          )}
        >
          <Field data-invalid={!!errors.email}>
            <FieldLabel htmlFor="lookup-email">Email</FieldLabel>
            <div className="flex flex-col gap-2 sm:flex-row">
              <Input
                id="lookup-email"
                type="email"
                autoComplete="email"
                aria-invalid={!!errors.email}
                {...form.register("email")}
              />
              <Button type="submit">
                <SearchIcon data-icon="inline-start" />
                Show orders
              </Button>
            </div>
            <FieldError errors={[errors.email]} />
          </Field>
        </form>
      </CardContent>
    </Card>
  )
}
