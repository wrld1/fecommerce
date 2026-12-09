import { ApiError } from "./api-error"

export async function request<T>(path: string, init?: RequestInit): Promise<T> {
  let res: Response
  try {
    res = await fetch(`/api${path}`, {
      ...init,
      headers: { "Content-Type": "application/json", ...init?.headers },
    })
  } catch {
    throw new ApiError(
      "Can't reach the server. Check your connection and try again."
    )
  }

  const body = await res.json().catch(() => null)

  if (!res.ok) {
    throw new ApiError(
      body?.error ?? `Request failed (${res.status}).`,
      body?.field
    )
  }
  return body as T
}
