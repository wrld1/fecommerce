export type Currency = "GBP" | "EUR"
export type Country = "GB" | "IE"
export type Category = "furniture" | "electronics" | null

export interface Product {
  id: string
  name: string
  shortDescription: string
  inStock: number
  allowSellingWhenOutOfStock: boolean
  category: Category
  priceList: { gbpMinor: number | null; eurMinor: number | null }
}

export interface DiscountCoupon {
  code: string
  expired: boolean
  discountPercentage: number
  category: Category
}

export interface Customer {
  id: string
  name: string
  email: string
  deliveryCountry: Country
  orderCurrency: Currency
  completedOrdersCount: number
  abandonedOrdersCount: number
  discountCoupons: DiscountCoupon[]
}

export type CustomerSettings = Partial<
  Pick<Customer, "deliveryCountry" | "orderCurrency">
>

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

/** Server-computed price breakdown. Shared by the checkout preview and the created order. */
export interface OrderQuote {
  currency: Currency
  deliveryCountry: Country
  vatRate: number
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
  customerEmail: string
  customerName: string
  createdAt: string
  expiresAt: string
  orderStatus: OrderStatus
  paymentStatus: PaymentStatus
  paymentAttempts: PaymentAttempt[]
}

/** `field` lets the UI attach the error to a form input (e.g. "email", "couponCode"). */
export class ApiError extends Error {
  readonly field?: string
  constructor(message: string, field?: string) {
    super(message)
    this.field = field
  }
}
