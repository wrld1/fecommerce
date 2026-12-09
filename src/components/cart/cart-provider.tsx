import { useMemo, useState, type ReactNode } from "react"

import type { OrderItemInput } from "@/api/types/order"

import { CartContext, MAX_QUANTITY, type CartState } from "./cart-context"

// shortcut: cart lives in memory and is lost on reload, persist to localStorage (or server) if that matters.
export function CartProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<OrderItemInput[]>([])

  const cart = useMemo<CartState>(() => {
    const setQuantity = (productId: string, quantity: number) =>
      setItems((current) => {
        if (quantity < 1)
          return current.filter((i) => i.productId !== productId)
        const clamped = Math.min(MAX_QUANTITY, quantity)
        return current.some((i) => i.productId === productId)
          ? current.map((i) =>
              i.productId === productId ? { ...i, quantity: clamped } : i
            )
          : [...current, { productId, quantity: clamped }]
      })

    return {
      items,
      count: items.reduce((n, i) => n + i.quantity, 0),
      setQuantity,
      add: (productId) =>
        setQuantity(
          productId,
          (items.find((i) => i.productId === productId)?.quantity ?? 0) + 1
        ),
      remove: (productId) => setQuantity(productId, 0),
      clear: () => setItems([]),
    }
  }, [items])

  return <CartContext value={cart}>{children}</CartContext>
}
