import type { ApiErrorCode } from "@/types/api.type"

export class ApiError extends Error {
  readonly status: number
  readonly code: ApiErrorCode
  readonly details?: Record<string, string>

  constructor(
    status: number,
    code: ApiErrorCode,
    message: string,
    details?: Record<string, string>
  ) {
    super(message)
    this.name = "ApiError"
    this.status = status
    this.code = code
    this.details = details
  }
}

export function getErrorMessage(
  error: unknown,
  fallback = "Something went wrong"
): string {
  if (error instanceof Error && error.message) return error.message
  return fallback
}

export const isApiError = (error: unknown): error is ApiError =>
  error instanceof ApiError
