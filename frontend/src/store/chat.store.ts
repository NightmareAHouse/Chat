import { create } from "zustand"
import type { ChatInterface } from "@/types/chat.type"
import { chatApi } from "@/services/chat.api"
import type {
  MessageInterface,
  SendMessageResult,
} from "@/types/messages.type.ts"

interface ChatStore {
  chats: ChatInterface[]
  pendingMessages: Partial<Record<string, MessageInterface>>
  draftMessages: Partial<Record<string, string>>
  isLoading: boolean
  error: string | null

  fetchChats: () => Promise<void>
  sendMessage: (chatId: string, message: string) => Promise<SendMessageResult>
  setDraftMessage: (chatId: string, content: string) => void
}

export const useChatStore = create<ChatStore>()((set, get) => ({
  chats: [],
  pendingMessages: {},
  draftMessages: {},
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

  sendMessage: async (
    chatId: string,
    content: string
  ): Promise<SendMessageResult> => {
    const { chats } = get()
    const chat = chats.find((element) => element.id === chatId)

    if (!chat)
      return {
        success: false,
        error: "Chat not found",
      }

    const trimmedContent = content.trim()

    if (!trimmedContent) {
      return {
        success: false,
        error: "Message cannot be empty",
      }
    }

    const pendingMessage: MessageInterface = {
      id: -Date.now(),
      content: trimmedContent,
      role: "user",
      createdAt: new Date().toISOString(),
    }

    set((state) => ({
      pendingMessages: {
        ...state.pendingMessages,
        [chatId]: pendingMessage,
      },
    }))

    try {
      const newMessage = await chatApi.sendMessage(chatId, {
        content: trimmedContent,
      })

      set((state) => {
        const pendingMessages = { ...state.pendingMessages }

        delete pendingMessages[chatId]

        return {
          pendingMessages,
          chats: state.chats.map((chat) => {
            if (chat.id !== chatId) return chat

            return {
              ...chat,
              messages: [...chat.messages, newMessage],
              lastMessage: newMessage,
              updatedAt: newMessage.createdAt,
            }
          }),
        }
      })

      return {
        success: true,
        message: newMessage,
      }
    } catch (error) {
      set((state) => {
        const pendingMessages = { ...state.pendingMessages }

        delete pendingMessages[chatId]

        return { pendingMessages }
      })

      return {
        success: false,
        error:
          error instanceof Error ? error.message : "Failed to send message",
      }
    }
  },

  setDraftMessage: (chatId, content) => {
    set((state) => {
      const draftMessages = { ...state.draftMessages }

      if (content === "") {
        delete draftMessages[chatId]
      } else {
        draftMessages[chatId] = content
      }

      return { draftMessages }
    })
  },
}))
