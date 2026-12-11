import { useParams } from "react-router"

import { useOrder } from "@/api/queries"
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert"
import { Skeleton } from "@/components/ui/skeleton"

import { ConfirmationEmailCard } from "./components/confirmation-email-card"
import { OrderHeader } from "./components/order-header"
import { OrderItemsCard } from "./components/order-items-card"
import { PaymentCard } from "./components/payment-card"
import { PaymentCountdown } from "./components/payment-countdown"

export function OrderDetailPage() {
  const { orderId = "" } = useParams()
  const { data: order, isPending, isError, error } = useOrder(orderId)

  if (isPending) return <Skeleton className="h-96" />
  if (isError) {
    return (
      <Alert variant="destructive">
        <AlertDescription>{error.message}</AlertDescription>
      </Alert>
    )
  }

  return (
    <div className="flex flex-col gap-6">
      <OrderHeader order={order} />

      {order.paymentStatus === "pending" && (
        <PaymentCountdown expiresAt={order.expiresAt} />
      )}
      {order.paymentStatus === "refund_pending" && (
        <Alert>
          <AlertTitle>Refund in progress</AlertTitle>
          <AlertDescription>
            This page updates automatically when the refund completes.
          </AlertDescription>
        </Alert>
      )}
      {order.paymentStatus === "refund_failed" && (
        <Alert variant="destructive">
          <AlertTitle>Refund failed</AlertTitle>
          <AlertDescription>
            The refund could not be processed. You can retry requesting a full
            refund.
          </AlertDescription>
        </Alert>
      )}

      <div className="grid items-start gap-6 lg:grid-cols-[1fr_360px]">
        <OrderItemsCard order={order} />
        <div className="flex flex-col gap-6">
          <PaymentCard order={order} />
          {order.paymentStatus !== "pending" &&
            order.paymentStatus !== "expired" && (
              <ConfirmationEmailCard orderId={order.id} />
            )}
        </div>
      </div>
    </div>
  )
}
