import { zodResolver } from "@hookform/resolvers/zod"
import { useForm, useWatch } from "react-hook-form"
import { useNavigate } from "react-router"

import { useCreateOrder } from "@/api/queries"
import { ApiError } from "@/api/types"
import { useCart } from "@/components/cart/cart-context"
import { Button } from "@/components/ui/button"
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import {
  Field,
  FieldError,
  FieldGroup,
  FieldLabel,
} from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import { Separator } from "@/components/ui/separator"
import { Spinner } from "@/components/ui/spinner"
import { toast } from "@/components/ui/toast"

import { checkoutSchema, type CheckoutValues } from "../checkout-schema"
import { QuoteSummary } from "./quote-summary"

export function CheckoutForm() {
  const cart = useCart()
  const navigate = useNavigate()
  const createOrder = useCreateOrder()

  const form = useForm<CheckoutValues>({
    resolver: zodResolver(checkoutSchema),
    defaultValues: { email: "", couponCode: "" },
  })
  const { errors } = form.formState

  const draft = checkoutSchema.safeParse(useWatch({ control: form.control }))
  const quoteInput = draft.success ? { ...draft.data, items: cart.items } : null

  function onSubmit(values: CheckoutValues) {
    createOrder.mutate(
      { ...values, items: cart.items },
      {
        onSuccess: (order) => {
          toast.add({
            title: "Order created",
            description: "Complete payment within 10 minutes.",
            type: "success",
          })
          navigate(`/orders/${order.id}`)
          cart.clear()
        },
        onError: (error) => {
          if (
            error instanceof ApiError &&
            (error.field === "email" || error.field === "couponCode")
          ) {
            form.setError(error.field, { message: error.message })
          } else {
            toast.add({
              title: "Could not create order",
              description: error.message,
              type: "error",
            })
          }
        },
      }
    )
  }

  return (
    <Card className="lg:sticky lg:top-20">
      <CardHeader>
        <CardTitle>Details</CardTitle>
        <CardDescription>
          Your currency, delivery country and VAT come from your account.
        </CardDescription>
      </CardHeader>
      <form
        onSubmit={form.handleSubmit(onSubmit)}
        noValidate
        className="contents"
      >
        <CardContent className="flex flex-col gap-6">
          <FieldGroup>
            <Field data-invalid={!!errors.email}>
              <FieldLabel htmlFor="email">Email</FieldLabel>
              <Input
                id="email"
                type="email"
                autoComplete="email"
                placeholder="alice@example.com"
                aria-invalid={!!errors.email}
                {...form.register("email")}
              />
              <FieldError errors={[errors.email]} />
            </Field>
            <Field data-invalid={!!errors.couponCode}>
              <FieldLabel htmlFor="couponCode">
                Coupon code (optional)
              </FieldLabel>
              <Input
                id="couponCode"
                autoCapitalize="characters"
                placeholder="WELCOME10"
                aria-invalid={!!errors.couponCode}
                {...form.register("couponCode")}
              />
              <FieldError errors={[errors.couponCode]} />
            </Field>
          </FieldGroup>
          <Separator />
          <QuoteSummary input={quoteInput} />
        </CardContent>
        <CardFooter>
          <Button
            type="submit"
            className="w-full"
            disabled={createOrder.isPending}
          >
            {createOrder.isPending && <Spinner data-icon="inline-start" />}
            Place order
          </Button>
        </CardFooter>
      </form>
    </Card>
  )
}
