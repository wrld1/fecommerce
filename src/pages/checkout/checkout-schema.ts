import { z } from "zod"

export const checkoutSchema = z.object({
  couponCode: z.string().trim().max(32, "Coupon code is too long.").optional(),
})

export type CheckoutValues = z.infer<typeof checkoutSchema>
