// shortcut: in-memory mock of the backend (resets on reload), replace these functions with fetch calls once the API exists.
// Pricing/expiry logic here only exists so the UI has realistic data; the server is the source of truth.
import {
  ApiError,
  type CreateOrderInput,
  type Customer,
  type Order,
  type OrderQuote,
  type Product,
} from "./types"

const VAT_RATES = { GB: 0.2, IE: 0.23 } as const
const PAYMENT_TTL_MS = 10 * 60 * 1000

const customers: Customer[] = [
  {
    id: "c1",
    name: "Alice Smith",
    email: "alice@example.com",
    deliveryCountry: "GB",
    orderCurrency: "GBP",
    completedOrdersCount: 3,
    abandonedOrdersCount: 1,
    discountCoupons: [
      {
        code: "WELCOME10",
        expired: false,
        discountPercentage: 10,
        category: null,
      },
      {
        code: "FURN20",
        expired: false,
        discountPercentage: 20,
        category: "furniture",
      },
      { code: "OLD5", expired: true, discountPercentage: 5, category: null },
    ],
  },
  {
    id: "c2",
    name: "Seán Murphy",
    email: "sean@example.ie",
    deliveryCountry: "IE",
    orderCurrency: "EUR",
    completedOrdersCount: 0,
    abandonedOrdersCount: 0,
    discountCoupons: [
      {
        code: "ELEC15",
        expired: false,
        discountPercentage: 15,
        category: "electronics",
      },
    ],
  },
]

const products: Product[] = [
  {
    id: "p1",
    name: "Oak Desk",
    shortDescription: "Solid oak desk, 140 × 70 cm.",
    inStock: 5,
    allowSellingWhenOutOfStock: false,
    category: "furniture",
    priceList: { gbpMinor: 34900, eurMinor: 39900 },
  },
  {
    id: "p2",
    name: "Ergonomic Chair",
    shortDescription: "Adjustable mesh office chair.",
    inStock: 0,
    allowSellingWhenOutOfStock: true,
    category: "furniture",
    priceList: { gbpMinor: 19999, eurMinor: 22999 },
  },
  {
    id: "p3",
    name: '27" Monitor',
    shortDescription: "QHD IPS monitor with USB-C.",
    inStock: 12,
    allowSellingWhenOutOfStock: false,
    category: "electronics",
    priceList: { gbpMinor: 27999, eurMinor: 31999 },
  },
  {
    id: "p4",
    name: "Mechanical Keyboard",
    shortDescription: "Hot-swappable, tactile switches.",
    inStock: 0,
    allowSellingWhenOutOfStock: false,
    category: "electronics",
    priceList: { gbpMinor: 8999, eurMinor: 9999 },
  },
  {
    id: "p5",
    name: "Desk Lamp",
    shortDescription: "Dimmable LED lamp.",
    inStock: 30,
    allowSellingWhenOutOfStock: false,
    category: null,
    priceList: { gbpMinor: 2499 },
  },
  {
    id: "p6",
    name: "Notebook Set",
    shortDescription: "Three A5 dotted notebooks.",
    inStock: 100,
    allowSellingWhenOutOfStock: false,
    category: null,
    priceList: { gbpMinor: 1299, eurMinor: 1499 },
  },
]

const orders: Order[] = []

const delay = (ms = 300) => new Promise((resolve) => setTimeout(resolve, ms))
const clone = <T>(value: T): T => structuredClone(value)

function findCustomer(email: string) {
  const normalised = email.trim().toLowerCase()
  const customer = customers.find((c) => c.email === normalised)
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

function quote(input: CreateOrderInput): OrderQuote {
  const customer = findCustomer(input.email)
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
    if (unitPriceMinor === undefined) {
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

export async function getProducts(): Promise<Product[]> {
  await delay()
  return clone(products)
}

export async function quoteOrder(input: CreateOrderInput): Promise<OrderQuote> {
  await delay(150)
  return quote(input)
}

export async function createOrder(input: CreateOrderInput): Promise<Order> {
  await delay()
  const priced = quote(input)
  const customer = findCustomer(input.email)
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
  await delay()
  const customer = findCustomer(email)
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
  // Simulates the async refund worker finishing a few seconds later.
  setTimeout(() => {
    order.paymentStatus = "refunded"
    order.orderStatus = "refunded"
    restock(order)
  }, 4000)
  return clone(order)
}
