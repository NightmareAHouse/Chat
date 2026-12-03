import type { SessionResponse } from "@/types/session.type"

export const sessionApi = {
  async createSession(): Promise<SessionResponse> {
    const response = await fetch("/api/sessions", {
      method: "POST",
    })

    if (!response.ok) {
      throw new Error("Failed to create session")
    }

    return response.json()
  },

  async getSession(token: string): Promise<SessionResponse | null> {
    const response = await fetch("/api/sessions", {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    })

    if (response.status === 401) return null

    if (!response.ok) {
      throw new Error("Failed to fetch session")
    }

    return response.json()
  },
}
