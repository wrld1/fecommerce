import { UserIcon } from "lucide-react"

import { useUpdateCustomerSettings } from "@/api/queries"
import type { Country, Currency } from "@/api/types/common"
import type { CustomerSettings } from "@/api/types/customer"
import { Button } from "@/components/ui/button"
import { Field, FieldGroup, FieldLabel } from "@/components/ui/field"
import {
  Popover,
  PopoverContent,
  PopoverDescription,
  PopoverHeader,
  PopoverTitle,
  PopoverTrigger,
} from "@/components/ui/popover"
import { toast } from "@/components/ui/toast"

import { useCurrentCustomer } from "./customer-context"
import { SettingSelect } from "./setting-select"

const countries: { value: Country; label: string }[] = [
  { value: "GB", label: "United Kingdom" },
  { value: "IE", label: "Ireland" },
]
const currencies: { value: Currency; label: string }[] = [
  { value: "GBP", label: "GBP (£)" },
  { value: "EUR", label: "EUR (€)" },
]

/** Header account switcher, plus the customer's delivery country and order currency. */
export function CustomerMenu() {
  const { customer, customers, select } = useCurrentCustomer()
  const update = useUpdateCustomerSettings()

  if (!customer) return null

  const save = (settings: CustomerSettings) =>
    update.mutate(
      { id: customer.id, settings },
      {
        onError: (error) =>
          toast.add({
            title: "Could not save your settings",
            description: error.message,
            type: "error",
          }),
      }
    )

  return (
    <Popover>
      <PopoverTrigger
        render={<Button variant="ghost" size="sm" />}
        aria-label={`Account: ${customer.name}, ${customer.deliveryCountry}, ${customer.orderCurrency}`}
      >
        <UserIcon data-icon="inline-start" />
        <span className="hidden sm:inline">{customer.name}</span>
        <span className="text-muted-foreground">
          {customer.deliveryCountry} · {customer.orderCurrency}
        </span>
      </PopoverTrigger>
      <PopoverContent align="end">
        <PopoverHeader>
          <PopoverTitle>Account</PopoverTitle>
          <PopoverDescription>
            Prices, VAT and checkout use these settings.
          </PopoverDescription>
        </PopoverHeader>
        <FieldGroup>
          <Field>
            <FieldLabel htmlFor="current-customer">Shopping as</FieldLabel>
            <SettingSelect
              id="current-customer"
              value={customer.id}
              items={customers.map((c) => ({ value: c.id, label: c.name }))}
              onChange={select}
            />
          </Field>
          <Field>
            <FieldLabel htmlFor="delivery-country">Delivery country</FieldLabel>
            <SettingSelect
              id="delivery-country"
              value={customer.deliveryCountry}
              items={countries}
              disabled={update.isPending}
              onChange={(deliveryCountry) => save({ deliveryCountry })}
            />
          </Field>
          <Field>
            <FieldLabel htmlFor="order-currency">Currency</FieldLabel>
            <SettingSelect
              id="order-currency"
              value={customer.orderCurrency}
              items={currencies}
              disabled={update.isPending}
              onChange={(orderCurrency) => save({ orderCurrency })}
            />
          </Field>
        </FieldGroup>
      </PopoverContent>
    </Popover>
  )
}
