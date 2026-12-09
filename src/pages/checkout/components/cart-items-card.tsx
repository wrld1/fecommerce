import { useQuote } from "@/api/queries"
import { CartItemList } from "@/components/cart/cart-item-list"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { formatMoney } from "@/lib/format"

import { useCheckoutQuoteInput } from "../use-checkout-quote-input"

export function CartItemsCard() {
  const { data: quote } = useQuote(useCheckoutQuoteInput())
  const discounts = Object.fromEntries(
    (quote?.lines ?? [])
      .filter((line) => line.discountMinor > 0)
      .map((line) => [
        line.productId,
        `−${formatMoney(line.discountMinor, quote!.currency)} with ${quote!.couponCode} (${quote!.discountPercentage}% off)`,
      ])
  )

  return (
    <Card>
      <CardHeader>
        <CardTitle>Items</CardTitle>
        <CardDescription>
          Adjust quantities before placing your order.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <CartItemList discounts={discounts} />
      </CardContent>
    </Card>
  )
}
