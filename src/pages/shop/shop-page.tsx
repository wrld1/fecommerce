import { ProductGrid } from "./components/product-grid"

export function ShopPage() {
  return (
    <div className="flex flex-col gap-4">
      <div>
        <h1 className="text-2xl font-semibold">Products</h1>
        <p className="text-sm text-muted-foreground">
          Prices exclude VAT. Your currency and VAT rate come from your account.
        </p>
      </div>
      <ProductGrid />
    </div>
  )
}
