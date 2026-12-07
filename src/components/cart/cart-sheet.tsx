import { ShoppingCartIcon } from "lucide-react"
import { useState } from "react"
import { useNavigate } from "react-router"

import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetFooter,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet"

import { CartEmpty } from "./cart-empty"
import { CartItemList } from "./cart-item-list"
import { useCart } from "./cart-context"

export function CartSheet() {
  const { count } = useCart()
  const [open, setOpen] = useState(false)
  const navigate = useNavigate()

  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetTrigger
        render={
          <Button
            variant="outline"
            size="sm"
            aria-label={`Cart, ${count} items`}
          />
        }
      >
        <ShoppingCartIcon data-icon="inline-start" />
        Cart
        {count > 0 && <Badge>{count}</Badge>}
      </SheetTrigger>
      <SheetContent>
        <SheetHeader>
          <SheetTitle>Your cart</SheetTitle>
          <SheetDescription>
            VAT, discounts and the total are calculated at checkout.
          </SheetDescription>
        </SheetHeader>
        <div className="flex-1 overflow-y-auto px-4">
          {count === 0 ? <CartEmpty /> : <CartItemList />}
        </div>
        <SheetFooter>
          <Button
            disabled={count === 0}
            onClick={() => {
              setOpen(false)
              navigate("/checkout")
            }}
          >
            Go to checkout
          </Button>
        </SheetFooter>
      </SheetContent>
    </Sheet>
  )
}
