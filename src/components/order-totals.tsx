import type { OrderQuote } from "@/api/types"
import { OrderTotalRow } from "@/components/order-total-row"
import { Separator } from "@/components/ui/separator"
import { formatMoney } from "@/lib/format"

export function OrderTotals({ quote }: { quote: OrderQuote }) {
  const money = (minor: number) => formatMoney(minor, quote.currency)
  return (
    <dl className="flex flex-col gap-2 text-sm">
      <OrderTotalRow
        label="Subtotal (ex. VAT)"
        value={money(quote.subtotalMinor)}
      />
      {quote.couponCode && (
        <OrderTotalRow
          label={`Discount ${quote.couponCode} (${quote.discountPercentage}%)`}
          value={`−${money(quote.discountMinor)}`}
        />
      )}
      <OrderTotalRow
        label={`VAT ${Math.round(quote.vatRate * 100)}% (${quote.deliveryCountry})`}
        value={money(quote.vatMinor)}
      />
      <Separator />
      <OrderTotalRow
        label="Total payable"
        value={money(quote.totalMinor)}
        strong
      />
    </dl>
  )
}
