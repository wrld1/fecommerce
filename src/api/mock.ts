import { ApiError } from "./api-error"
import type { Order } from "./types/order"

const notYet = (what: string) =>
  Promise.reject(new ApiError(`${what} isn't available yet.`))

export const refundOrder = (_id: string): Promise<Order> => notYet("Refund")
