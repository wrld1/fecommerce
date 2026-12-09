import type { Product } from "@/api/types/product"
import { Badge } from "@/components/ui/badge"

export function StockBadge({ product }: { product: Product }) {
  if (product.inStock > 0) {
    return <Badge variant="secondary">{product.inStock} in stock</Badge>
  }
  if (product.allowSellingWhenOutOfStock) {
    return <Badge variant="outline">Backorder</Badge>
  }
  return <Badge variant="destructive">Out of stock</Badge>
}
