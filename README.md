# fecommerce

React + TypeScript + Vite frontend for the Fena Orders assessment.

* Backend repository: [`fecommerce-orders`](https://github.com/wrld1/fecommerce-orders)
* Architecture, technical decisions, production readiness & AI summary: [`ARCHITECTURE.md`](https://github.com/wrld1/fecommerce-orders/blob/main/ARCHITECTURE.md)

---

## Tech Stack

* **React 19** + **TypeScript** + **Vite**
* **React Router** for client routing
* **TanStack Query** for server state & automatic polling of pending orders, refunds, and confirmation emails
* **React Hook Form** + **Zod** for form validation
* **Tailwind CSS v4** + **shadcn/ui** for responsive UI components

---

## Prerequisites & Setup

1. Start the backend services, API (`http://localhost:3000`), and background worker first — see [`fecommerce-orders/README.md`](https://github.com/wrld1/fecommerce-orders#readme).
2. Install and run the frontend:

```sh
npm install
npm run dev   # http://localhost:5173 (proxies /api/* to http://localhost:3000)
```

---

## Scripts

| Script | What it does |
|---|---|
| `npm run dev` | Start Vite dev server on `http://localhost:5173` with `/api` proxy |
| `npm run typecheck` | Run TypeScript type checking (`tsc --noEmit`) |
| `npm run lint` | Run ESLint across `src/` |
| `npm run build` | Typecheck and build production bundle to `dist/` |
| `npm run preview` | Preview production build locally |

---

## Features & Flows

* **Shop (`/`):** Browse seeded products with stock badges, currency availability guards (items without a price in the active customer's currency cannot be added), and account switcher (`Delivery country` & `Currency` in the header).
* **Cart Drawer:** Add/remove items and adjust quantities (capped to available stock when backordering is disabled).
* **Checkout (`/checkout`):** Editable email field (prefilled from active customer, debounced 400 ms for live quote updates), coupon selector, and server-computed breakdown (subtotal, discount, VAT, total payable).
* **Orders (`/orders`):** Look up paginated order history by customer email.
* **Order Detail (`/orders/:orderId`):** Live 10-minute expiry countdown, simulated **Pay (success / fail)** with client-persisted `Idempotency-Key` across retries, **Request / Retry full refund**, payment attempts log, and live **Confirmation email** status/preview with dead-letter retry.
