import type { Product } from "@/api/types/product"
import { formatMoney } from "@/lib/format"

export function ProductPrices({ product }: { product: Product }) {
  const { gbpMinor, eurMinor } = product.priceList
  return (
    <p className="text-sm font-medium tabular-nums">
      {[
        gbpMinor !== null && formatMoney(gbpMinor, "GBP"),
        eurMinor !== null && formatMoney(eurMinor, "EUR"),
      ]
        .filter(Boolean)
        .join(" · ")}
      <span className="font-normal text-muted-foreground"> ex. VAT</span>
    </p>
  )
}
