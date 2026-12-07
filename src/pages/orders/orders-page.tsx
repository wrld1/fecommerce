import { useSearchParams } from "react-router"

import { OrderLookupForm } from "./components/order-lookup-form"
import { OrdersResults } from "./components/orders-results"

export function OrdersPage() {
  const [params, setParams] = useSearchParams()
  const email = params.get("email") ?? ""

  return (
    <div className="flex flex-col gap-6">
      <div>
        <h1 className="text-2xl font-semibold">Orders</h1>
        <p className="text-sm text-muted-foreground">
          Look up orders by the email used at checkout.
        </p>
      </div>
      <OrderLookupForm
        defaultEmail={email}
        onSubmit={(value) => setParams({ email: value })}
      />
      {email && <OrdersResults email={email} />}
    </div>
  )
}
