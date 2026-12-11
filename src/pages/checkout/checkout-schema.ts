import { z } from "zod"

export const checkoutSchema = z.object({
  email: z.string().trim().pipe(z.email("Enter a valid email address.")),
  couponCode: z.string().trim().max(32, "Coupon code is too long.").optional(),
})

export type CheckoutValues = z.infer<typeof checkoutSchema>
