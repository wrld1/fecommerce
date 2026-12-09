import type { Category, Country, Currency } from "./common"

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
