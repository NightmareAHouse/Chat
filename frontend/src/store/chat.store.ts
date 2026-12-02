import { create } from "zustand"
import type { ChatInterface } from "@/types/chat.type"
import { chatApi } from "@/services/chat.api"

interface ChatStore {
  chats: ChatInterface[]
  isLoading: boolean
  error: string | null

  fetchChats: () => Promise<void>
}

export const useChatStore = create<ChatStore>()((set, get) => ({
  chats: [],
  isLoading: false,
  error: null,

  fetchChats: async () => {
    if (get().isLoading) return

    set({ isLoading: true, error: null })

    try {
      const chats = await chatApi.getChats()

      set({ chats })
    } catch (error) {
      set({
        error: error instanceof Error ? error.message : "Unknown error",
      })
    } finally {
      set({ isLoading: false })
    }
  },
}))
