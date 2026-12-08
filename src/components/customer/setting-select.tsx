import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"

interface SettingSelectProps<T extends string> {
  id: string
  value: T
  items: { value: T; label: string }[]
  onChange: (value: T) => void
  disabled?: boolean
}

export function SettingSelect<T extends string>({
  id,
  value,
  items,
  onChange,
  disabled,
}: SettingSelectProps<T>) {
  return (
    <Select
      items={items}
      value={value}
      disabled={disabled}
      onValueChange={(next) => {
        if (next !== null && next !== value) onChange(next)
      }}
    >
      <SelectTrigger id={id} className="w-full">
        <SelectValue />
      </SelectTrigger>
      <SelectContent>
        {items.map((item) => (
          <SelectItem key={item.value} value={item.value}>
            {item.label}
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  )
}
