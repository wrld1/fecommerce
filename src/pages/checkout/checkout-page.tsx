import { zodResolver } from "@hookform/resolvers/zod"
import { FormProvider, useForm } from "react-hook-form"
import { Link } from "react-router"

import { CartEmpty } from "@/components/cart/cart-empty"
import { useCart } from "@/components/cart/cart-context"
import { Button } from "@/components/ui/button"

import { CartItemsCard } from "./components/cart-items-card"
import { checkoutSchema, type CheckoutValues } from "./checkout-schema"
import { CheckoutForm } from "./components/checkout-form"

export function CheckoutPage() {
  const { count } = useCart()
  const form = useForm<CheckoutValues>({
    resolver: zodResolver(checkoutSchema),
    defaultValues: { email: "", couponCode: "" },
  })

  return (
    <div className="flex flex-col gap-6">
      <h1 className="text-2xl font-semibold">Checkout</h1>
      {count === 0 ? (
        <CartEmpty
          action={
            <Button render={<Link to="/" />} nativeButton={false}>
              Browse products
            </Button>
          }
        />
      ) : (
        <FormProvider {...form}>
          <div className="grid items-start gap-6 lg:grid-cols-[1fr_400px]">
            <CartItemsCard />
            <CheckoutForm />
          </div>
        </FormProvider>
      )}
    </div>
  )
}
