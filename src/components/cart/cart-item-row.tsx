import { MinusIcon, PlusIcon, Trash2Icon } from "lucide-react"

import type { OrderItemInput } from "@/api/types/order"
import type { Product } from "@/api/types/product"
import { ProductPrices } from "@/components/product-prices"
import { Button } from "@/components/ui/button"

import { MAX_QUANTITY, useCart } from "./cart-context"

export function CartItemRow({
  item,
  product,
  discount,
}: {
  item: OrderItemInput
  product?: Product
  discount?: string
}) {
  const cart = useCart()
  const name = product?.name ?? item.productId
  const maxQuantity =
    product && !product.allowSellingWhenOutOfStock
      ? Math.min(MAX_QUANTITY, Math.max(product.inStock, 0))
      : MAX_QUANTITY

  return (
    <li className="flex flex-col gap-2">
      <div className="flex items-start justify-between gap-2">
        <div className="flex min-w-0 flex-col gap-1">
          <span className="truncate font-medium">{name}</span>
          {product && <ProductPrices product={product} />}
          {discount && (
            <span className="text-sm font-medium text-emerald-600 dark:text-emerald-400">
              {discount}
            </span>
          )}
        </div>
        <Button
          variant="ghost"
          size="icon"
          aria-label={`Remove ${name}`}
          onClick={() => cart.remove(item.productId)}
        >
          <Trash2Icon />
        </Button>
      </div>
      <div className="flex items-center gap-2">
        <Button
          variant="outline"
          size="icon"
          aria-label={`Decrease ${name} quantity`}
          onClick={() => cart.setQuantity(item.productId, item.quantity - 1)}
        >
          <MinusIcon />
        </Button>
        <span className="w-8 text-center tabular-nums" aria-live="polite">
          {item.quantity}
        </span>
        <Button
          variant="outline"
          size="icon"
          aria-label={`Increase ${name} quantity`}
          disabled={item.quantity >= maxQuantity}
          onClick={() => cart.setQuantity(item.productId, item.quantity + 1)}
        >
          <PlusIcon />
        </Button>
      </div>
    </li>
  )
}
