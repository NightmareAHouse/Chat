import type { SessionResponse } from "@/types/session.type"
import { request } from "@/api/http"
import { isApiError } from "@/api/errors"

export const sessionApi = {
  createSession(): Promise<SessionResponse> {
    return request<SessionResponse>("/sessions", {
      method: "POST",
      auth: false,
    })
  },

  async getSession(token: string): Promise<SessionResponse | null> {
    try {
      return await request<SessionResponse>("/sessions", {
        auth: false,
        headers: { Authorization: `Bearer ${token}` },
      })
    } catch (error) {
      if (isApiError(error) && error.status === 401) return null
      throw error
    }
  },
}
