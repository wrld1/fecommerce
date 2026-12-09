import { ApiError } from "./api-error"
import type { Order } from "./types/order"

// shortcut: no backend endpoints yet for paying or refunding orders; replace with real calls when they exist.
const notYet = (what: string) =>
  Promise.reject(new ApiError(`${what} isn't available yet.`))

export const payOrder = (
  _id: string,
  _outcome: "succeeded" | "failed"
): Promise<Order> => notYet("Payment")

export const refundOrder = (_id: string): Promise<Order> => notYet("Refund")
