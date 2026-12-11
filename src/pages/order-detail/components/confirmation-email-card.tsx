import { MailIcon, RotateCcwIcon } from "lucide-react"

import { useOrderEmails, useRetryEmailNotification } from "@/api/queries"
import type { EmailNotificationStatus } from "@/api/types/notification"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Spinner } from "@/components/ui/spinner"
import { toast } from "@/components/ui/toast"
import { formatDateTime, formatStatus } from "@/lib/format"

const badgeVariants: Record<
  EmailNotificationStatus,
  "default" | "secondary" | "destructive" | "outline"
> = {
  pending: "outline",
  sending: "secondary",
  sent: "default",
  dead_letter: "destructive",
}

export function ConfirmationEmailCard({ orderId }: { orderId: string }) {
  const { data: emails, isPending, isError, error } = useOrderEmails(
    orderId,
    true
  )
  const retry = useRetryEmailNotification()
  const email = emails?.[0]

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <MailIcon className="size-4" />
          Confirmation email
        </CardTitle>
        <CardDescription className="flex items-center gap-2">
          Status{" "}
          <Badge variant={email ? badgeVariants[email.status] : "outline"}>
            {email ? formatStatus(email.status) : "Queued"}
          </Badge>
        </CardDescription>
      </CardHeader>
      <CardContent className="flex flex-col gap-3">
        {isError ? (
          <Alert variant="destructive">
            <AlertDescription>{error.message}</AlertDescription>
          </Alert>
        ) : isPending || !email ? (
          <p className="flex items-center gap-2 text-sm text-muted-foreground">
            <Spinner />
            Waiting for background worker to send confirmation email…
          </p>
        ) : (
          <>
            <div className="flex flex-col gap-1 text-xs text-muted-foreground">
              <span>To: {email.recipientEmail}</span>
              <span>
                Attempts: {email.attempts}
                {email.sentAt ? ` · Sent ${formatDateTime(email.sentAt)}` : ""}
              </span>
            </div>
            {email.lastError && (
              <Alert variant="destructive">
                <AlertDescription>{email.lastError}</AlertDescription>
              </Alert>
            )}
            <div className="rounded-md border bg-muted/40 p-3 text-xs">
              <p className="mb-2 font-medium">{email.subject}</p>
              <pre className="font-sans whitespace-pre-wrap text-muted-foreground">
                {email.body}
              </pre>
            </div>
          </>
        )}
      </CardContent>
      {email?.status === "dead_letter" && (
        <CardFooter>
          <Button
            variant="outline"
            disabled={retry.isPending}
            onClick={() =>
              retry.mutate(email.id, {
                onSuccess: () =>
                  toast.add({
                    title: "Email retry queued",
                    type: "success",
                  }),
                onError: (err) =>
                  toast.add({
                    title: "Could not retry email",
                    description: err.message,
                    type: "error",
                  }),
              })
            }
          >
            {retry.isPending ? (
              <Spinner data-icon="inline-start" />
            ) : (
              <RotateCcwIcon data-icon="inline-start" />
            )}
            Retry email
          </Button>
        </CardFooter>
      )}
    </Card>
  )
}
