import type { z } from 'zod'

export class ApiError extends Error {
  readonly status?: number
  constructor(message: string, status?: number) {
    super(message)
    this.status = status
  }
}

/** Typed JSON fetcher — every remote payload is validated with zod. */
export async function getJson<T>(url: string, schema: z.ZodType<T>, signal?: AbortSignal): Promise<T> {
  const res = await fetch(url, { signal, headers: { Accept: 'application/json' } })
  if (!res.ok) throw new ApiError(`Request failed (${res.status})`, res.status)
  const parsed = schema.safeParse(await res.json())
  if (!parsed.success) throw new ApiError('Unexpected response shape')
  return parsed.data
}
