import { useMemo, useState, type ReactNode } from "react"

import { useCustomers } from "@/api/queries"

import { CustomerContext, type CurrentCustomerState } from "./customer-context"

const STORAGE_KEY = "currentCustomerId"

export function CustomerProvider({ children }: { children: ReactNode }) {
  const { data: customers = [] } = useCustomers()
  const [selectedId, setSelectedId] = useState(() =>
    localStorage.getItem(STORAGE_KEY)
  )

  const state = useMemo<CurrentCustomerState>(
    () => ({
      customers,
      customer:
        customers.find((c) => c.id === selectedId) ?? customers[0] ?? null,
      select: (id) => {
        localStorage.setItem(STORAGE_KEY, id)
        setSelectedId(id)
      },
    }),
    [customers, selectedId]
  )

  return <CustomerContext value={state}>{children}</CustomerContext>
}
