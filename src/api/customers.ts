import { request } from "./client"
import type { Customer, CustomerSettings } from "./types"

export const getCustomers = () => request<Customer[]>("/customers")

export const updateCustomerSettings = (id: string, settings: CustomerSettings) =>
  request<Customer>(`/customers/${id}`, {
    method: "PATCH",
    body: JSON.stringify(settings),
  })
