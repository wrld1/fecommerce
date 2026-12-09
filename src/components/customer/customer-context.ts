import { createContext, useContext } from "react"

import type { Customer } from "@/api/types/customer"

export interface CurrentCustomerState {
  /** Null while customers load, or if none exist. */
  customer: Customer | null
  customers: Customer[]
  select: (id: string) => void
}

export const CustomerContext = createContext<CurrentCustomerState | undefined>(
  undefined
)

export function useCurrentCustomer() {
  const state = useContext(CustomerContext)
  if (!state)
    throw new Error("useCurrentCustomer must be used inside <CustomerProvider>")
  return state
}
