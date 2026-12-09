import type { OrderStatus, PaymentStatus } from "@/api/types/order"
import { Badge } from "@/components/ui/badge"
import { formatStatus } from "@/lib/format"

const variants: Record<
  OrderStatus | PaymentStatus,
  "default" | "secondary" | "destructive" | "outline"
> = {
  awaiting_payment: "outline",
  pending: "outline",
  confirmed: "default",
  paid: "default",
  cancelled: "destructive",
  expired: "destructive",
  refund_failed: "destructive",
  refund_pending: "secondary",
  refunded: "secondary",
}

export function StatusBadge({
  status,
}: {
  status: OrderStatus | PaymentStatus
}) {
  return <Badge variant={variants[status]}>{formatStatus(status)}</Badge>
}
