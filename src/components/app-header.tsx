import { NavLink } from "react-router"

import { CartSheet } from "@/components/cart/cart-sheet"
import { CustomerMenu } from "@/components/customer/customer-menu"
import { Button } from "@/components/ui/button"

const navItems = [
  { to: "/", label: "Shop", end: true },
  { to: "/orders", label: "Orders", end: false },
]

export function AppHeader() {
  return (
    <header className="sticky top-0 z-10 border-b bg-background/95 backdrop-blur">
      <div className="mx-auto flex h-14 max-w-7xl items-center gap-4 px-4 sm:px-6">
        <span className="font-semibold">Fena Shop</span>
        <nav className="flex gap-1">
          {navItems.map((item) => (
            <Button
              key={item.to}
              variant="ghost"
              size="sm"
              className="aria-[current=page]:bg-muted"
              render={<NavLink to={item.to} end={item.end} />}
              nativeButton={false}
            >
              {item.label}
            </Button>
          ))}
        </nav>
        <div className="ml-auto flex items-center gap-2">
          <CustomerMenu />
          <CartSheet />
        </div>
      </div>
    </header>
  )
}
