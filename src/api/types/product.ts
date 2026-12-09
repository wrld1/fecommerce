import type { Category } from "./common"

export interface Product {
  id: string
  name: string
  shortDescription: string
  inStock: number
  allowSellingWhenOutOfStock: boolean
  category: Category
  priceList: { gbpMinor: number | null; eurMinor: number | null }
}
