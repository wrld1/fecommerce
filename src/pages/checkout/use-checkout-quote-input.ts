import { useFormContext, useWatch } from "react-hook-form"

import type { CreateOrderInput } from "@/api/types/order"
import { useCart } from "@/components/cart/cart-context"
import { useCurrentCustomer } from "@/components/customer/customer-context"

import { checkoutSchema, type CheckoutValues } from "./checkout-schema"

export function useCheckoutQuoteInput(): CreateOrderInput | null {
  const { control } = useFormContext<CheckoutValues>()
  const cart = useCart()
  const { customer } = useCurrentCustomer()
  const draft = checkoutSchema.safeParse(useWatch({ control }))

  return draft.success && customer
    ? { ...draft.data, email: customer.email, items: cart.items }
    : null
}
