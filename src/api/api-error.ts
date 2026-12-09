/** `field` lets the UI attach the error to a form input (e.g. "email", "couponCode"). */
export class ApiError extends Error {
  readonly field?: string
  constructor(message: string, field?: string) {
    super(message)
    this.field = field
  }
}
