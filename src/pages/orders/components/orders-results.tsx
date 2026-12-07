import { useOrders } from "@/api/queries"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { Skeleton } from "@/components/ui/skeleton"

import { OrdersEmpty } from "./orders-empty"
import { OrdersTable } from "./orders-table"

export function OrdersResults({ email }: { email: string }) {
  const { data: orders, isPending, isError, error } = useOrders(email)

  if (isPending) return <Skeleton className="h-48" />
  if (isError) {
    return (
      <Alert variant="destructive">
        <AlertDescription>{error.message}</AlertDescription>
      </Alert>
    )
  }
  if (orders.length === 0) return <OrdersEmpty email={email} />
  return <OrdersTable orders={orders} />
}
