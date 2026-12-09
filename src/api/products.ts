import { request } from "./client"
import type { Product } from "./types/product"

export const getProducts = () => request<Product[]>("/products")
