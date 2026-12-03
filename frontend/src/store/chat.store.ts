import { create } from "zustand"
import type { ChatInterface } from "@/types/chat.type"
import { chatApi } from "@/services/chat.api"
import { useSessionStore } from "@/store/session.store"
import type { MessageInterface, SendMessageResult } from "@/types/messages.type"

interface ChatStore {
  chats: ChatInterface[]
  pendingMessages: Partial<Record<string, MessageInterface>>
  draftMessages: Partial<Record<string, string>>
  isLoading: boolean
  error: string | null

  fetchChats: () => Promise<void>
  createChat: (chatName: string) => Promise<ChatInterface | null>
  makeFavoriteChat: (chatId: string) => Promise<void>
  sendMessage: (chatId: string, content: string) => Promise<SendMessageResult>
  setDraftMessage: (chatId: string, content: string) => void
  receiveMessage: (chatId: string, message: MessageInterface) => void
  markAsRead: (chatId: string) => Promise<void>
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

  createChat: async (chatName) => {
    if (get().isLoading) return null

    set({ isLoading: true, error: null })

    try {
      const newChat = await chatApi.createChat(chatName)

      set((state) => ({
        chats: [...state.chats, newChat],
      }))

      return newChat
    } catch (error) {
      set({
        error: error instanceof Error ? error.message : "Unknown error",
      })

      return null
    } finally {
      set({ isLoading: false })
    }
  },

  makeFavoriteChat: async (chatId) => {
    const chat = get().chats.find((chat) => chat.id === chatId)

    if (!chat) return

    try {
      const { isFavorite } = await chatApi.makeFavoriteChat(
        chatId,
        !chat.isFavorite
      )

      set((state) => ({
        chats: state.chats.map((chat) =>
          chat.id === chatId ? { ...chat, isFavorite } : chat
        ),
      }))
    } catch (error) {
      console.error("Failed to update favorite chat:", error)
    }
  },

  sendMessage: async (
    chatId: string,
    content: string
  ): Promise<SendMessageResult> => {
    const user = useSessionStore.getState().user

    if (!user)
      return {
        success: false,
        error: "Unauthorized",
      }

    const { chats } = get()
    const chat = chats.find((element) => element.id === chatId)

    if (!chat)
      return {
        success: false,
        error: "Chat not found",
      }

    const trimmedContent = content.trim()

    if (!trimmedContent)
      return {
        success: false,
        error: "Message cannot be empty",
      }

    const pendingMessage: MessageInterface = {
      id: -Date.now(),
      content: trimmedContent,
      userId: user.id,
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
        userId: user.id,
      })

      get().receiveMessage(chatId, newMessage)

      set((state) => {
        const pendingMessages = { ...state.pendingMessages }

        delete pendingMessages[chatId]

        return { pendingMessages }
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

  receiveMessage: (chatId, message) => {
    set((state) => ({
      chats: state.chats.map((chat) => {
        if (
          chat.id !== chatId ||
          chat.messages.some((chatMessage) => chatMessage.id === message.id)
        )
          return chat

        const isLatest =
          !chat.lastMessage ||
          Date.parse(message.createdAt) >=
            Date.parse(chat.lastMessage.createdAt)

        return {
          ...chat,
          messages: [...chat.messages, message],
          lastMessage: isLatest ? message : chat.lastMessage,
          updatedAt: isLatest ? message.createdAt : chat.updatedAt,
        }
      }),
    }))
  },

  markAsRead: async (chatId) => {
    const chat = get().chats.find((chat) => chat.id === chatId)

    if (
      !chat ||
      !chat.lastMessage ||
      chat.lastReadMessageId >= chat.lastMessage.id
    )
      return

    try {
      const { lastReadMessageId } = await chatApi.markAsRead(chatId)

      set((state) => ({
        chats: state.chats.map((chat) =>
          chat.id === chatId
            ? {
                ...chat,
                lastReadMessageId: Math.max(
                  chat.lastReadMessageId ?? 0,
                  lastReadMessageId
                ),
              }
            : chat
        ),
      }))
    } catch (error) {
      console.error("Failed to mark chat as read:", error)
    }
  },
}))
