import { useQuote } from "@/api/queries"
import type { CreateOrderInput } from "@/api/types"
import { OrderTotals } from "@/components/order-totals"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { Skeleton } from "@/components/ui/skeleton"

/** Server-computed totals for the current draft; the UI never calculates prices itself. */
export function QuoteSummary({ input }: { input: CreateOrderInput | null }) {
  const quote = useQuote(input)

  if (!input) {
    return (
      <p className="text-sm text-muted-foreground">
        Enter your email to see VAT and the total in your currency.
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
