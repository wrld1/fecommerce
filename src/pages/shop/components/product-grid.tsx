import { useProducts } from "@/api/queries"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { Skeleton } from "@/components/ui/skeleton"

import { ProductCard } from "./product-card"

export function ProductGrid() {
  const { data: products, isPending, isError, error } = useProducts()

  if (isError) {
    return (
      <Alert variant="destructive">
        <AlertDescription>{error.message}</AlertDescription>
      </Alert>
    )
  }

  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {isPending
        ? Array.from({ length: 6 }, (_, i) => (
            <Skeleton key={i} className="h-52" />
          ))
        : products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
    </div>
  )
}
