import { useQuote } from "@/api/queries"
import type { CreateOrderInput } from "@/api/types/order"
import { OrderTotals } from "@/components/order-totals"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { Skeleton } from "@/components/ui/skeleton"

export function QuoteSummary({ input }: { input: CreateOrderInput | null }) {
  const quote = useQuote(input)

  if (!input) {
    return (
      <p className="text-sm text-muted-foreground">
        Enter a valid email to calculate totals.
      </p>
    )
  }
  if (quote.isError) {
    return (
      <Alert variant="destructive">
        <AlertDescription>{quote.error.message}</AlertDescription>
      </Alert>
    )
  }
  if (!quote.data) return <Skeleton className="h-28" />
  return <OrderTotals quote={quote.data} />
}
