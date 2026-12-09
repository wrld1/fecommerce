import { Link } from "react-router"

import type { Order } from "@/api/types/order"
import { StatusBadge } from "@/components/status-badge"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { formatDateTime, formatMoney } from "@/lib/format"

export function OrdersTable({ orders }: { orders: Order[] }) {
  return (
    <Table>
      <TableHeader>
        <TableRow>
          <TableHead>Order</TableHead>
          <TableHead>Created</TableHead>
          <TableHead className="text-right">Items</TableHead>
          <TableHead className="text-right">Total</TableHead>
          <TableHead>Order status</TableHead>
          <TableHead>Payment</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {orders.map((order) => (
          <TableRow key={order.id}>
            <TableCell className="font-medium">
              <Link
                to={`/orders/${order.id}`}
                className="underline-offset-4 hover:underline"
              >
                {order.id}
              </Link>
            </TableCell>
            <TableCell>{formatDateTime(order.createdAt)}</TableCell>
            <TableCell className="text-right tabular-nums">
              {order.lines.reduce((n, l) => n + l.quantity, 0)}
            </TableCell>
            <TableCell className="text-right tabular-nums">
              {formatMoney(order.totalMinor, order.currency)}
            </TableCell>
            <TableCell>
              <StatusBadge status={order.orderStatus} />
            </TableCell>
            <TableCell>
              <StatusBadge status={order.paymentStatus} />
            </TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  )
}
