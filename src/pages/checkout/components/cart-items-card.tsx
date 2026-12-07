import { CartItemList } from "@/components/cart/cart-item-list"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"

export function CartItemsCard() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Items</CardTitle>
        <CardDescription>
          Adjust quantities before placing your order.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <CartItemList />
      </CardContent>
    </Card>
  )
}
