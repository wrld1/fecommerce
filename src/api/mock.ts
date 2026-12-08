import {
  ApiError,
  type CreateOrderInput,
  type Customer,
  type Order,
  type OrderQuote,
  type Product,
} from "./types"
import { getCustomers } from "./customers"
import { getProducts } from "./products"

const VAT_RATES = { GB: 0.2, IE: 0.23 } as const
const PAYMENT_TTL_MS = 10 * 60 * 1000

// Products come from the real API; the mock keeps its own copy only to price and stock mock orders.
let products: Product[] = []
async function loadProducts() {
  if (products.length === 0) products = await getProducts()
}

const orders: Order[] = []

const delay = (ms = 300) => new Promise((resolve) => setTimeout(resolve, ms))
const clone = <T>(value: T): T => structuredClone(value)

// Customers come from the real API on every call, so currency/country changes apply immediately.
async function findCustomer(email: string): Promise<Customer> {
  const normalised = email.trim().toLowerCase()
  const customer = (await getCustomers()).find((c) => c.email === normalised)
  if (!customer)
    throw new ApiError("No customer found with this email.", "email")
  return customer
}

function findOrder(id: string) {
  const order = orders.find((o) => o.id === id)
  if (!order) throw new ApiError("Order not found.")
  return expireIfDue(order)
}

// Real app: a background worker does this; the mock applies it lazily on read.
function expireIfDue(order: Order) {
  if (
    order.paymentStatus === "pending" &&
    Date.now() >= Date.parse(order.expiresAt)
  ) {
    order.paymentStatus = "expired"
    order.orderStatus = "cancelled"
    restock(order)
  }
  return order
}

function restock(order: Order) {
  for (const line of order.lines) {
    const product = products.find((p) => p.id === line.productId)
    if (product) product.inStock += line.quantity
  }
}

function quote(input: CreateOrderInput, customer: Customer): OrderQuote {
  const currency = customer.orderCurrency
  const vatRate = VAT_RATES[customer.deliveryCountry]

  const code = input.couponCode?.trim().toUpperCase() || null
  const coupon = code
    ? customer.discountCoupons.find((c) => c.code === code)
    : undefined
  if (code && (!coupon || coupon.expired)) {
    throw new ApiError(
      "This coupon is not valid for your account.",
      "couponCode"
    )
  }

  const lines = input.items.map(({ productId, quantity }) => {
    const product = products.find((p) => p.id === productId)
    if (!product) throw new ApiError("Product not found.")
    const unitPriceMinor =
      currency === "GBP"
        ? product.priceList.gbpMinor
        : product.priceList.eurMinor
    if (unitPriceMinor === null) {
      throw new ApiError(`${product.name} is not available in ${currency}.`)
    }
    if (quantity > product.inStock && !product.allowSellingWhenOutOfStock) {
      throw new ApiError(`Only ${product.inStock} × ${product.name} in stock.`)
    }
    const netMinor = unitPriceMinor * quantity
    const applies =
      coupon &&
      (coupon.category === null || coupon.category === product.category)
    const discountMinor = applies
      ? Math.round((netMinor * coupon.discountPercentage) / 100)
      : 0
    const vatMinor = Math.round((netMinor - discountMinor) * vatRate)
    return {
      productId,
      productName: product.name,
      category: product.category,
      quantity,
      unitPriceMinor,
      netMinor,
      discountMinor,
      vatMinor,
      totalMinor: netMinor - discountMinor + vatMinor,
    }
  })

  if (coupon && lines.every((l) => l.discountMinor === 0)) {
    throw new ApiError(
      `${coupon.code} only applies to ${coupon.category} products.`,
      "couponCode"
    )
  }

  const sum = (key: "netMinor" | "discountMinor" | "vatMinor" | "totalMinor") =>
    lines.reduce((acc, l) => acc + l[key], 0)

  return {
    currency,
    deliveryCountry: customer.deliveryCountry,
    vatRate,
    couponCode: coupon?.code ?? null,
    discountPercentage: coupon?.discountPercentage ?? null,
    lines,
    subtotalMinor: sum("netMinor"),
    discountMinor: sum("discountMinor"),
    vatMinor: sum("vatMinor"),
    totalMinor: sum("totalMinor"),
  }
}

export async function quoteOrder(input: CreateOrderInput): Promise<OrderQuote> {
  const [customer] = await Promise.all([
    findCustomer(input.email),
    loadProducts(),
  ])
  return quote(input, customer)
}

export async function createOrder(input: CreateOrderInput): Promise<Order> {
  const [customer] = await Promise.all([
    findCustomer(input.email),
    loadProducts(),
    delay(),
  ])
  const priced = quote(input, customer)
  for (const line of priced.lines) {
    products.find((p) => p.id === line.productId)!.inStock -= line.quantity
  }
  const now = Date.now()
  const order: Order = {
    ...priced,
    id: `ord_${crypto.randomUUID().slice(0, 8)}`,
    customerEmail: customer.email,
    customerName: customer.name,
    createdAt: new Date(now).toISOString(),
    expiresAt: new Date(now + PAYMENT_TTL_MS).toISOString(),
    orderStatus: "awaiting_payment",
    paymentStatus: "pending",
    paymentAttempts: [],
  }
  orders.unshift(order)
  return clone(order)
}

export async function listOrders(email: string): Promise<Order[]> {
  const customer = await findCustomer(email)
  return clone(
    orders.filter((o) => o.customerEmail === customer.email).map(expireIfDue)
  )
}

export async function getOrder(id: string): Promise<Order> {
  await delay(200)
  return clone(findOrder(id))
}

export async function payOrder(
  id: string,
  outcome: "succeeded" | "failed"
): Promise<Order> {
  await delay(600)
  const order = findOrder(id)
  if (order.paymentStatus !== "pending") {
    throw new ApiError(
      `Order cannot be paid (payment is ${order.paymentStatus}).`
    )
  }
  order.paymentAttempts.push({
    id: crypto.randomUUID(),
    at: new Date().toISOString(),
    outcome,
  })
  if (outcome === "succeeded") {
    order.paymentStatus = "paid"
    order.orderStatus = "confirmed"
  }
  return clone(order)
}

export async function refundOrder(id: string): Promise<Order> {
  await delay()
  const order = findOrder(id)
  if (order.paymentStatus !== "paid") {
    throw new ApiError("Only paid orders can be refunded.")
  }
  order.paymentStatus = "refund_pending"
  setTimeout(() => {
    order.paymentStatus = "refunded"
    order.orderStatus = "refunded"
    restock(order)
  }, 4000)
  return clone(order)
}
