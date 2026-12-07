import { create } from "zustand"
import { sessionApi } from "@/api/session.api"
import type { UserInterface } from "@/types/user.type"
import { setAuthToken } from "@/api/http"
import { getErrorMessage } from "@/api/errors"

interface SessionStore {
  user: UserInterface | null
  token: string | null
  isLoading: boolean
  error: string | null

  initializeSession: () => Promise<void>
}

const STORAGE_KEY = "chat:session"

export const useSessionStore = create<SessionStore>()((set, get) => ({
  user: null,
  token: null,
  isLoading: false,
  error: null,

  initializeSession: async () => {
    if (get().isLoading) return

    set({ isLoading: true, error: null })

    try {
      const token = localStorage.getItem(STORAGE_KEY)

      let session = token ? await sessionApi.getSession(token) : null

      if (!session) {
        session = await sessionApi.createSession()
      }

      setAuthToken(session.token)
      localStorage.setItem(STORAGE_KEY, session.token)

      set({
        user: session.user,
        token: session.token,
      })
    } catch (error) {
      set({
        error: getErrorMessage(error, "Failed to initialize session"),
      })
    } finally {
      set({ isLoading: false })
    }
  },
}))
