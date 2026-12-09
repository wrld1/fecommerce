import { useEffect } from "react"
import { Controller, useFormContext } from "react-hook-form"
import { useNavigate } from "react-router"

import { useCreateOrder } from "@/api/queries"
import type { DiscountCoupon } from "@/api/types/customer"
import { ApiError } from "@/api/api-error"
import { useCart } from "@/components/cart/cart-context"
import { useCurrentCustomer } from "@/components/customer/customer-context"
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
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { Separator } from "@/components/ui/separator"
import { Spinner } from "@/components/ui/spinner"
import { toast } from "@/components/ui/toast"

import type { CheckoutValues } from "../checkout-schema"
import { useCheckoutQuoteInput } from "../use-checkout-quote-input"
import { QuoteSummary } from "./quote-summary"

const couponLabel = (c: DiscountCoupon) =>
  `${c.code}: ${c.discountPercentage}% off${c.category ? ` ${c.category}` : ""}${c.expired ? " (expired)" : ""}`

export function CheckoutForm() {
  const cart = useCart()
  const navigate = useNavigate()
  const createOrder = useCreateOrder()
  const { customer } = useCurrentCustomer()

  const form = useFormContext<CheckoutValues>()
  const { resetField } = form // stable; the context object itself is new every render
  const { errors } = form.formState

  useEffect(() => {
    resetField("couponCode")
  }, [customer?.id, resetField])

  const coupons = customer?.discountCoupons ?? []
  const couponItems = [
    { value: null, label: "No coupon" },
    ...coupons.map((c) => ({ value: c.code, label: couponLabel(c) })),
  ]

  const quoteInput = useCheckoutQuoteInput()

  function onSubmit(values: CheckoutValues) {
    if (!customer) return
    createOrder.mutate(
      { ...values, email: customer.email, items: cart.items },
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
          if (error instanceof ApiError && error.field === "couponCode") {
            form.setError("couponCode", { message: error.message })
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
          {customer
            ? `Ordering as ${customer.name} (${customer.email}). Change delivery country or currency from the account menu.`
            : "Loading your account…"}
        </CardDescription>
      </CardHeader>
      <form
        onSubmit={form.handleSubmit(onSubmit)}
        noValidate
        className="contents"
      >
        <CardContent className="flex flex-col gap-6">
          <FieldGroup>
            <Field data-invalid={!!errors.couponCode}>
              <FieldLabel htmlFor="couponCode">Coupon</FieldLabel>
              <Controller
                control={form.control}
                name="couponCode"
                render={({ field }) => (
                  <Select
                    items={couponItems}
                    value={field.value || null}
                    onValueChange={(code) => field.onChange(code ?? "")}
                    disabled={coupons.length === 0}
                  >
                    <SelectTrigger
                      id="couponCode"
                      className="w-full"
                      aria-invalid={!!errors.couponCode}
                      onBlur={field.onBlur}
                    >
                      <SelectValue
                        placeholder={
                          coupons.length ? "No coupon" : "You have no coupons"
                        }
                      />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value={null}>No coupon</SelectItem>
                      {coupons.map((c) => (
                        <SelectItem
                          key={c.code}
                          value={c.code}
                          disabled={c.expired}
                        >
                          {couponLabel(c)}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                )}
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
            disabled={!customer || createOrder.isPending}
          >
            {createOrder.isPending && <Spinner data-icon="inline-start" />}
            Place order
          </Button>
        </CardFooter>
      </form>
    </Card>
  )
}
