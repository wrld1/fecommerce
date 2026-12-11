import { request } from "./client"
import type { CreateOrderInput, Order, OrderQuote } from "./types/order"

export const quoteOrder = (input: CreateOrderInput) =>
  request<OrderQuote>("/orders/quote", {
    method: "POST",
    body: JSON.stringify(input),
  })

export const createOrder = (input: CreateOrderInput) =>
  request<Order>("/orders", { method: "POST", body: JSON.stringify(input) })

export const getOrder = (id: string) => request<Order>(`/orders/${id}`)

export const listOrders = (email: string) =>
  request<Order[]>(`/orders?${new URLSearchParams({ email, limit: "50" })}`)

export const payOrder = (
  id: string,
  outcome: "succeeded" | "failed",
  idempotencyKey: string
) =>
  request<Order>(`/orders/${id}/payments`, {
    method: "POST",
    headers: { "Idempotency-Key": idempotencyKey },
    body: JSON.stringify({ outcome }),
  })

export const refundOrder = (id: string, idempotencyKey: string) =>
  request<Order>(`/orders/${id}/refunds`, {
    method: "POST",
    headers: { "Idempotency-Key": idempotencyKey },
  })
