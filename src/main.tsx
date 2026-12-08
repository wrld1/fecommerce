import { QueryClient, QueryClientProvider } from "@tanstack/react-query"
import { StrictMode } from "react"
import { createRoot } from "react-dom/client"
import { BrowserRouter } from "react-router"

import "./index.css"
import App from "./App.tsx"
import { ThemeProvider } from "@/components/theme-provider.tsx"
import { CartProvider } from "@/components/cart/cart-provider"
import { CustomerProvider } from "@/components/customer/customer-provider"
import { Toaster } from "@/components/ui/toast"

const queryClient = new QueryClient()

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <ThemeProvider>
      <QueryClientProvider client={queryClient}>
        <BrowserRouter>
          <Toaster>
            <CustomerProvider>
              <CartProvider>
                <App />
              </CartProvider>
            </CustomerProvider>
          </Toaster>
        </BrowserRouter>
      </QueryClientProvider>
    </ThemeProvider>
  </StrictMode>
)
