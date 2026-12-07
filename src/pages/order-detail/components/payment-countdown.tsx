import { useEffect, useState } from "react"

import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert"

function useCountdown(until: string) {
  const [now, setNow] = useState(Date.now)
  useEffect(() => {
    const timer = setInterval(() => setNow(Date.now()), 1000)
    return () => clearInterval(timer)
  }, [])
  const ms = Math.max(0, Date.parse(until) - now)
  return `${Math.floor(ms / 60000)}:${String(Math.floor((ms % 60000) / 1000)).padStart(2, "0")}`
}

export function PaymentCountdown({ expiresAt }: { expiresAt: string }) {
  const remaining = useCountdown(expiresAt)
  return (
    <Alert>
      <AlertTitle>Awaiting payment</AlertTitle>
      <AlertDescription>
        Pay within <span className="font-medium tabular-nums">{remaining}</span>{" "}
        or the order expires automatically.
      </AlertDescription>
    </Alert>
  )
}
