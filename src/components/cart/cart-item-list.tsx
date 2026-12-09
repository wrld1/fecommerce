import { useProducts } from "@/api/queries"

import { CartItemRow } from "./cart-item-row"
import { useCart } from "./cart-context"

export function CartItemList({
  discounts = {},
}: {
  discounts?: Record<string, string>
}) {
  const { items } = useCart()
  const { data: products = [] } = useProducts()

  return (
    <ul className="flex flex-col gap-4">
      {items.map((item) => (
        <CartItemRow
          key={item.productId}
          item={item}
          product={products.find((p) => p.id === item.productId)}
          discount={discounts[item.productId]}
        />
      ))}
    </ul>
  )
}
