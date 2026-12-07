import type { Product } from "@/api/types"
import { formatMoney } from "@/lib/format"

/** Price per currency the product is sold in; the customer's currency is only known at checkout. */
export function ProductPrices({ product }: { product: Product }) {
  const { gbpMinor, eurMinor } = product.priceList
  return (
    <p className="text-sm font-medium tabular-nums">
      {[
        gbpMinor !== undefined && formatMoney(gbpMinor, "GBP"),
        eurMinor !== undefined && formatMoney(eurMinor, "EUR"),
      ]
        .filter(Boolean)
        .join(" · ")}
      <span className="font-normal text-muted-foreground"> ex. VAT</span>
    </p>
  )
}
