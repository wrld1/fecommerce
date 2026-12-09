import type { Category, Country, Currency } from "./common"

export interface OrderItemInput {
  productId: string
  quantity: number
}

export interface CreateOrderInput {
  email: string
  couponCode?: string
  items: OrderItemInput[]
}

export interface OrderLine {
  productId: string
  productName: string
  category: Category
  quantity: number
  unitPriceMinor: number
  netMinor: number
  discountMinor: number
  vatMinor: number
  totalMinor: number
}

export interface OrderQuote {
  currency: Currency
  deliveryCountry: Country
  vatRateBps: number
  couponCode: string | null
  discountPercentage: number | null
  lines: OrderLine[]
  subtotalMinor: number
  discountMinor: number
  vatMinor: number
  totalMinor: number
}

export type OrderStatus =
  "awaiting_payment" | "confirmed" | "cancelled" | "refunded"
export type PaymentStatus =
  | "pending"
  | "paid"
  | "expired"
  | "refund_pending"
  | "refunded"
  | "refund_failed"

export interface PaymentAttempt {
  id: string
  at: string
  outcome: "succeeded" | "failed"
}

export interface Order extends OrderQuote {
  id: string
  customer: { name: string; email: string }
  createdAt: string
  expiresAt: string
  orderStatus: OrderStatus
  paymentStatus: PaymentStatus
  /** Not sent by the API until payments exist. */
  paymentAttempts?: PaymentAttempt[]
}
