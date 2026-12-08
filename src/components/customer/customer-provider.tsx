import { useMemo, useState, type ReactNode } from "react"

import { useCustomers } from "@/api/queries"

import { CustomerContext, type CurrentCustomerState } from "./customer-context"

const STORAGE_KEY = "currentCustomerId"

// shortcut: no auth, the shopper picks who they are from a list; replace with a login session for real users.
export function CustomerProvider({ children }: { children: ReactNode }) {
  const { data: customers = [] } = useCustomers()
  const [selectedId, setSelectedId] = useState(() =>
    localStorage.getItem(STORAGE_KEY)
  )

  const state = useMemo<CurrentCustomerState>(
    () => ({
      customers,
      // Falls back to the first customer if nothing is stored or the stored one no longer exists.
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
