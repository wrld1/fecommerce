import type { Order } from "@/api/types/order"
import { OrderTotals } from "@/components/order-totals"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { formatMoney } from "@/lib/format"

export function OrderItemsCard({ order }: { order: Order }) {
  const money = (minor: number) => formatMoney(minor, order.currency)

  return (
    <Card>
      <CardHeader>
        <CardTitle>Items</CardTitle>
        <CardDescription>
          Delivery to {order.deliveryCountry}, prices in {order.currency}.
        </CardDescription>
      </CardHeader>
      <CardContent className="flex flex-col gap-6">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Product</TableHead>
              <TableHead className="text-right">Qty</TableHead>
              <TableHead className="text-right">Unit price</TableHead>
              <TableHead className="text-right">Discount</TableHead>
              <TableHead className="text-right">VAT</TableHead>
              <TableHead className="text-right">Total</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {order.lines.map((line) => (
              <TableRow key={line.productId}>
                <TableCell className="font-medium">
                  {line.productName}
                </TableCell>
                <TableCell className="text-right tabular-nums">
                  {line.quantity}
                </TableCell>
                <TableCell className="text-right tabular-nums">
                  {money(line.unitPriceMinor)}
                </TableCell>
                <TableCell className="text-right tabular-nums">
                  {line.discountMinor ? `−${money(line.discountMinor)}` : "—"}
                </TableCell>
                <TableCell className="text-right tabular-nums">
                  {money(line.vatMinor)}
                </TableCell>
                <TableCell className="text-right tabular-nums">
                  {money(line.totalMinor)}
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
        <OrderTotals quote={order} />
      </CardContent>
    </Card>
  )
}
