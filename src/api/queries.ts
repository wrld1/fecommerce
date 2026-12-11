import {
  keepPreviousData,
  useMutation,
  useQuery,
  useQueryClient,
} from "@tanstack/react-query"

import { getCustomers, updateCustomerSettings } from "./customers"
import {
  createOrder,
  getOrder,
  listOrders,
  payOrder,
  quoteOrder,
  refundOrder,
} from "./orders"
import { getProducts } from "./products"
import type { CreateOrderInput, Order } from "./types/order"
import type { Customer, CustomerSettings } from "./types/customer"

export const queryKeys = {
  products: ["products"] as const,
  customers: ["customers"] as const,
  quote: (input: CreateOrderInput) => ["quote", input] as const,
  orders: (email: string) => ["orders", email] as const,
  order: (id: string) => ["order", id] as const,
}

export function useProducts() {
  return useQuery({ queryKey: queryKeys.products, queryFn: getProducts })
}

export function useCustomers() {
  return useQuery({ queryKey: queryKeys.customers, queryFn: getCustomers })
}

export function useUpdateCustomerSettings() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: (vars: { id: string; settings: CustomerSettings }) =>
      updateCustomerSettings(vars.id, vars.settings),
    onSuccess: (updated) => {
      queryClient.setQueryData<Customer[]>(queryKeys.customers, (list) =>
        list?.map((c) => (c.id === updated.id ? updated : c))
      )
      queryClient.invalidateQueries({ queryKey: ["quote"] })
    },
  })
}

export function useQuote(input: CreateOrderInput | null) {
  return useQuery({
    queryKey: queryKeys.quote(input!),
    queryFn: () => quoteOrder(input!),
    enabled: input !== null,
    placeholderData: keepPreviousData,
    retry: false,
  })
}

export function useOrders(email: string) {
  return useQuery({
    queryKey: queryKeys.orders(email),
    queryFn: () => listOrders(email),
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
    queryFn: () => getOrder(id),
    retry: false,
    refetchInterval: (query) => (isInFlight(query.state.data) ? 10000 : false),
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
      queryClient.invalidateQueries({ queryKey: queryKeys.customers })
    },
  })
}

export const useCreateOrder = () => useOrderMutation(createOrder)
export const usePayOrder = () =>
  useOrderMutation(
    (vars: {
      id: string
      outcome: "succeeded" | "failed"
      idempotencyKey: string
    }) => payOrder(vars.id, vars.outcome, vars.idempotencyKey)
  )
export const useRefundOrder = () =>
  useOrderMutation((vars: { id: string; idempotencyKey: string }) =>
    refundOrder(vars.id, vars.idempotencyKey)
  )
