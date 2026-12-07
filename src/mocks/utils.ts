import { HttpResponse } from "msw"
import type { ApiErrorCode } from "@/types/api.type"

export const errorResponse = (
  status: number,
  code: ApiErrorCode,
  message: string,
  details?: Record<string, string>
) => HttpResponse.json({ error: { code, message, details } }, { status })

export const unauthorized = () =>
  errorResponse(401, "UNAUTHORIZED", "Unauthorized")
export const notFound = (what = "Resource") =>
  errorResponse(404, "NOT_FOUND", `${what} not found`)
