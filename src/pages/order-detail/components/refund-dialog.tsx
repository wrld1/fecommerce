import { RotateCcwIcon } from "lucide-react"

import { useRefundOrder } from "@/api/queries"
import type { Order } from "@/api/types/order"
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog"
import { Button } from "@/components/ui/button"
import { Spinner } from "@/components/ui/spinner"
import { toast } from "@/components/ui/toast"
import { formatMoney } from "@/lib/format"

export function RefundDialog({ order }: { order: Order }) {
  const refund = useRefundOrder()

  return (
    <AlertDialog>
      <AlertDialogTrigger
        render={<Button variant="outline" disabled={refund.isPending} />}
      >
        {refund.isPending ? (
          <Spinner data-icon="inline-start" />
        ) : (
          <RotateCcwIcon data-icon="inline-start" />
        )}
        Request full refund
      </AlertDialogTrigger>
      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle>Refund this order?</AlertDialogTitle>
          <AlertDialogDescription>
            The full amount of {formatMoney(order.totalMinor, order.currency)}{" "}
            will be refunded. This cannot be undone.
          </AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter>
          <AlertDialogCancel>Cancel</AlertDialogCancel>
          <AlertDialogAction
            onClick={() =>
              refund.mutate(order.id, {
                onSuccess: () =>
                  toast.add({ title: "Refund requested", type: "success" }),
                onError: (error) =>
                  toast.add({
                    title: "Refund failed",
                    description: error.message,
                    type: "error",
                  }),
              })
            }
          >
            Refund
          </AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  )
}
