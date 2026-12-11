import type { Order } from "@/api/types/order"
import { StatusBadge } from "@/components/status-badge"
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { formatDateTime } from "@/lib/format"

import { PaymentButtons } from "./payment-buttons"
import { RefundDialog } from "./refund-dialog"

export function PaymentCard({ order }: { order: Order }) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Payment</CardTitle>
        <CardDescription className="flex items-center gap-2">
          Status <StatusBadge status={order.paymentStatus} />
        </CardDescription>
      </CardHeader>
      <CardContent>
        {!order.paymentAttempts?.length ? (
          <p className="text-sm text-muted-foreground">
            No payment attempts yet.
          </p>
        ) : (
          <ul className="flex flex-col gap-2 text-sm">
            {order.paymentAttempts.map((attempt) => (
              <li key={attempt.id} className="flex justify-between gap-4">
                <span className="text-muted-foreground">
                  {formatDateTime(attempt.createdAt)}
                </span>
                <span className="capitalize">{attempt.outcome}</span>
              </li>
            ))}
          </ul>
        )}
      </CardContent>
      {order.paymentStatus === "pending" && (
        <CardFooter>
          <PaymentButtons orderId={order.id} />
        </CardFooter>
      )}
      {(order.paymentStatus === "paid" ||
        order.paymentStatus === "refund_failed") && (
        <CardFooter>
          <RefundDialog order={order} />
        </CardFooter>
      )}
    </Card>
  )
}
