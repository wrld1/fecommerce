import {
  keepPreviousData,
  useMutation,
  useQuery,
  useQueryClient,
} from "@tanstack/react-query"

import * as api from "./mock"
import type { CreateOrderInput, Order } from "./types"

export const queryKeys = {
  products: ["products"] as const,
  quote: (input: CreateOrderInput) => ["quote", input] as const,
  orders: (email: string) => ["orders", email] as const,
  order: (id: string) => ["order", id] as const,
}

export function useProducts() {
  return useQuery({ queryKey: queryKeys.products, queryFn: api.getProducts })
}

export function useQuote(input: CreateOrderInput | null) {
  return useQuery({
    queryKey: queryKeys.quote(input!),
    queryFn: () => api.quoteOrder(input!),
    enabled: input !== null,
    placeholderData: keepPreviousData,
    retry: false,
  })
}

export function useOrders(email: string) {
  return useQuery({
    queryKey: queryKeys.orders(email),
    queryFn: () => api.listOrders(email),
    enabled: email !== "",
    retry: false,
  })
}

const isInFlight = (order?: Order) =>
  order?.paymentStatus === "pending" ||
  order?.paymentStatus === "refund_pending"

export function useOrder(id: string) {
  return useQuery({
    queryKey: queryKeys.order(id),
    queryFn: () => api.getOrder(id),
    retry: false,
    // Poll while the server may change the status on its own (expiry, async refund).
    refetchInterval: (query) => (isInFlight(query.state.data) ? 5000 : false),
  })
}

function useOrderMutation<TVars>(fn: (vars: TVars) => Promise<Order>) {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: fn,
    onSuccess: (order) => {
      queryClient.setQueryData(queryKeys.order(order.id), order)
      queryClient.invalidateQueries({ queryKey: ["orders"] })
      queryClient.invalidateQueries({ queryKey: queryKeys.products })
    },
  })
}

export const useCreateOrder = () => useOrderMutation(api.createOrder)
export const usePayOrder = () =>
  useOrderMutation((vars: { id: string; outcome: "succeeded" | "failed" }) =>
    api.payOrder(vars.id, vars.outcome)
  )
export const useRefundOrder = () => useOrderMutation(api.refundOrder)
