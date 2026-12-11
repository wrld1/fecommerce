import { request } from "./client"
import type { EmailNotification } from "./types/notification"

export const listOrderEmails = (orderId: string) =>
  request<EmailNotification[]>(
    `/notifications/emails?${new URLSearchParams({ orderId })}`
  )

export const retryEmailNotification = (id: string) =>
  request<EmailNotification>(`/notifications/emails/${id}/retry`, {
    method: "POST",
  })
