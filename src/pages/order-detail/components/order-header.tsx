import { ArrowLeftIcon } from "lucide-react"
import { Link } from "react-router"

import type { Order } from "@/api/types"
import { StatusBadge } from "@/components/status-badge"
import { Button } from "@/components/ui/button"
import { formatDateTime } from "@/lib/format"

export function OrderHeader({ order }: { order: Order }) {
  return (
    <div className="flex flex-col gap-2">
      <Button
        variant="ghost"
        size="sm"
        className="self-start"
        render={
          <Link
            to={`/orders?email=${encodeURIComponent(order.customerEmail)}`}
          />
        }
        nativeButton={false}
      >
        <ArrowLeftIcon data-icon="inline-start" />
        All orders
      </Button>
      <div className="flex flex-wrap items-center gap-2">
        <h1 className="text-2xl font-semibold">Order {order.id}</h1>
        <StatusBadge status={order.orderStatus} />
      </div>
      <p className="text-sm text-muted-foreground">
        {order.customerName} · {order.customerEmail} · created{" "}
        {formatDateTime(order.createdAt)}
      </p>
    </div>
  )
}
