import { useFormContext, useWatch } from "react-hook-form"

import type { CreateOrderInput } from "@/api/types/order"
import { useCart } from "@/components/cart/cart-context"
import { useDebounce } from "@/hooks/use-debounce"

import { checkoutSchema, type CheckoutValues } from "./checkout-schema"

export function useCheckoutQuoteInput(): CreateOrderInput | null {
  const { control } = useFormContext<CheckoutValues>()
  const cart = useCart()
  const watched = useWatch({ control })
  const email = useDebounce(watched.email ?? "", 400)
  const draft = checkoutSchema.safeParse({ ...watched, email })

  return draft.success && cart.items.length > 0
    ? { ...draft.data, items: cart.items }
    : null
}
