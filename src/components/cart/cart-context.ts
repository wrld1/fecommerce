import { createContext, useContext } from "react"

import type { OrderItemInput } from "@/api/types/order"

export const MAX_QUANTITY = 99

export interface CartState {
  items: OrderItemInput[]
  count: number
  add: (productId: string) => void
  setQuantity: (productId: string, quantity: number) => void
  remove: (productId: string) => void
  clear: () => void
}

export const CartContext = createContext<CartState | undefined>(undefined)

export function useCart() {
  const cart = useContext(CartContext)
  if (!cart) throw new Error("useCart must be used inside <CartProvider>")
  return cart
}
