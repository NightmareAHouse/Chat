import { ApiError } from "./errors"
import type { ApiErrorBody } from "@/types/api.type"

export const API_URL = import.meta.env.VITE_API_URL

let authToken: string | null = null

export const setAuthToken = (token: string | null) => {
  authToken = token
}

type RequestOptions = Omit<RequestInit, "body"> & {
  body?: unknown
  auth?: boolean
}

export async function request<T>(
  path: string,
  { body, auth = true, headers, ...init }: RequestOptions = {}
): Promise<T> {
  const finalHeaders = new Headers(headers)

  if (body !== undefined) finalHeaders.set("Content-Type", "application/json")

  if (auth) {
    if (!authToken) throw new ApiError(401, "UNAUTHORIZED", "Unauthorized")
    finalHeaders.set("Authorization", `Bearer ${authToken}`)
  }

  let response: Response

  try {
    response = await fetch(`${API_URL}${path}`, {
      ...init,
      headers: finalHeaders,
      body: body !== undefined ? JSON.stringify(body) : undefined,
    })
  } catch (error) {
    if (error instanceof DOMException && error.name === "AbortError")
      throw error
    throw new ApiError(0, "NETWORK_ERROR", "No connection to the server")
  }

  if (!response.ok) {
    const data = (await response
      .json()
      .catch(() => null)) as ApiErrorBody | null

    throw new ApiError(
      response.status,
      data?.error.code ?? "UNKNOWN_ERROR",
      data?.error.message ?? `Request failed (${response.status})`,
      data?.error.details
    )
  }

  if (response.status === 204) return undefined as T

  return response.json() as Promise<T>
}
