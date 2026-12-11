export type EmailNotificationStatus =
  | "pending"
  | "sending"
  | "sent"
  | "dead_letter"

export interface EmailNotification {
  id: string
  orderId: string
  type: "order_confirmation"
  recipientEmail: string
  subject: string
  body: string
  status: EmailNotificationStatus
  attempts: number
  lastError: string | null
  sentAt: string | null
  createdAt: string
  updatedAt: string
}
