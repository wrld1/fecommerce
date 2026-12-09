import type { Currency } from "@/api/types/common"

export const formatMoney = (minor: number, currency: Currency) =>
  new Intl.NumberFormat("en-GB", { style: "currency", currency }).format(
    minor / 100
  )

export const formatDateTime = (iso: string) =>
  new Intl.DateTimeFormat("en-GB", {
    dateStyle: "medium",
    timeStyle: "short",
  }).format(new Date(iso))

export const formatStatus = (status: string) =>
  status.charAt(0).toUpperCase() + status.slice(1).replace(/_/g, " ")
