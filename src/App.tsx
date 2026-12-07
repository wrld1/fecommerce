import { Route, Routes } from "react-router"

import { AppHeader } from "@/components/app-header"
import { CheckoutPage } from "@/pages/checkout/checkout-page"
import { OrderDetailPage } from "@/pages/order-detail/order-detail-page"
import { OrdersPage } from "@/pages/orders/orders-page"
import { ShopPage } from "@/pages/shop/shop-page"

export function App() {
  return (
    <div className="flex min-h-svh flex-col">
      <AppHeader />
      <main className="mx-auto w-full max-w-7xl flex-1 p-4 sm:p-6">
        <Routes>
          <Route path="/" element={<ShopPage />} />
          <Route path="/checkout" element={<CheckoutPage />} />
          <Route path="/orders" element={<OrdersPage />} />
          <Route path="/orders/:orderId" element={<OrderDetailPage />} />
        </Routes>
      </main>
    </div>
  )
}

export default App
