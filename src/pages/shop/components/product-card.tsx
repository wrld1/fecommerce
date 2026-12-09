import { PlusIcon } from "lucide-react"

import type { Product } from "@/api/types/product"
import { useCart } from "@/components/cart/cart-context"
import { ProductPrices } from "@/components/product-prices"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { toast } from "@/components/ui/toast"

import { StockBadge } from "./stock-badge"

const isOrderable = (p: Product) =>
  p.inStock > 0 || p.allowSellingWhenOutOfStock

export function ProductCard({ product }: { product: Product }) {
  const cart = useCart()

  return (
    <Card>
      <img
        src={`https://picsum.photos/seed/${product.id}/800/600`}
        alt=""
        loading="lazy"
        className="aspect-4/3 w-full bg-muted object-cover"
      />
      <CardHeader>
        <CardTitle>{product.name}</CardTitle>
        <CardDescription>{product.shortDescription}</CardDescription>
      </CardHeader>
      <CardContent className="flex flex-col gap-3">
        <div className="flex flex-wrap gap-2">
          {product.category && (
            <Badge variant="outline">{product.category}</Badge>
          )}
          <StockBadge product={product} />
        </div>
        <ProductPrices product={product} />
      </CardContent>
      <CardFooter className="mt-auto">
        <Button
          className="w-full"
          variant="outline"
          disabled={!isOrderable(product)}
          onClick={() => {
            cart.add(product.id)
            toast.add({
              title: `${product.name} added to cart`,
              type: "success",
            })
          }}
        >
          <PlusIcon data-icon="inline-start" />
          Add to cart
        </Button>
      </CardFooter>
    </Card>
  )
}
