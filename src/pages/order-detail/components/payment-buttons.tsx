import { useRef } from "react"
import { CheckIcon, XIcon } from "lucide-react"

import { usePayOrder } from "@/api/queries"
import { Button } from "@/components/ui/button"
import { Spinner } from "@/components/ui/spinner"
import { toast } from "@/components/ui/toast"

type Outcome = "succeeded" | "failed"

export function PaymentButtons({ orderId }: { orderId: string }) {
  const pay = usePayOrder()
  const keysRef = useRef<Record<string, string>>({})
  const pendingOutcome = pay.isPending ? pay.variables?.outcome : undefined

  function simulatePayment(outcome: Outcome) {
    const slot = `${orderId}:${outcome}`
    const idempotencyKey = (keysRef.current[slot] ??= crypto.randomUUID())

    pay.mutate(
      { id: orderId, outcome, idempotencyKey },
      {
        onSuccess: () => {
          delete keysRef.current[slot]
          if (outcome === "succeeded") {
            toast.add({
              title: "Payment successful",
              description: "A confirmation email is on its way.",
              type: "success",
            })
          } else {
            toast.add({
              title: "Payment failed",
              description: "You can try again before the order expires.",
              type: "error",
            })
          }
        },
        onError: (error) =>
          toast.add({
            title: "Payment error",
            description: error.message,
            type: "error",
          }),
      }
    )
  }

  return (
    <div className="flex w-full flex-col gap-2">
      <Button
        disabled={pay.isPending}
        onClick={() => simulatePayment("succeeded")}
      >
        {pendingOutcome === "succeeded" ? (
          <Spinner data-icon="inline-start" />
        ) : (
          <CheckIcon data-icon="inline-start" />
        )}
        Simulate successful payment
      </Button>
      <Button
        variant="outline"
        disabled={pay.isPending}
        onClick={() => simulatePayment("failed")}
      >
        {pendingOutcome === "failed" ? (
          <Spinner data-icon="inline-start" />
        ) : (
          <XIcon data-icon="inline-start" />
        )}
        Simulate failed payment
      </Button>
    </div>
  )
}
