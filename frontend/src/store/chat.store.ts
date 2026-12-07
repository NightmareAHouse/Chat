import { create } from "zustand"
import type { ChatInterface } from "@/types/chat.type"
import { chatApi } from "@/api/chat.api"
import { useSessionStore } from "@/store/session.store"
import type { MessageInterface, SendMessageResult } from "@/types/messages.type"
import { getErrorMessage } from "@/api/errors"

const removeKey = <T>(record: Partial<Record<string, T>>, key: string) => {
  const copy = { ...record }
  delete copy[key]
  return copy
}

interface ChatStore {
  chats: ChatInterface[]
  pendingMessages: Partial<Record<string, MessageInterface>>
  draftMessages: Partial<Record<string, string>>
  isLoading: boolean
  error: string | null
  isCreating: boolean
  createError: string | null

  fetchChats: () => Promise<void>
  createChat: (chatName: string) => Promise<ChatInterface | null>
  resetCreateError: () => void
  toggleFavorite: (chatId: string) => Promise<void>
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
  isCreating: false,
  createError: null,

  fetchChats: async () => {
    if (get().isLoading) return

    set({ isLoading: true, error: null })

    try {
      const chats = await chatApi.getChats()

      set({ chats })
    } catch (error) {
      set({
        error: getErrorMessage(error, "Failed to load chats"),
      })
    } finally {
      set({ isLoading: false })
    }
  },

  createChat: async (chatName) => {
    if (get().isCreating) return null

    set({ isCreating: true, createError: null })

    try {
      const newChat = await chatApi.createChat(chatName)

      set((state) => ({
        chats: [...state.chats, newChat],
      }))

      return newChat
    } catch (error) {
      set({
        createError: getErrorMessage(error, "Failed to create chat"),
      })

      return null
    } finally {
      set({ isCreating: false })
    }
  },

  resetCreateError: () => set({ createError: null }),

  toggleFavorite: async (chatId) => {
    const chat = get().chats.find((chat) => chat.id === chatId)
    if (!chat) return

    const updateFavorite = (isFavorite: boolean) =>
      set((state) => ({
        chats: state.chats.map((item) =>
          item.id === chatId ? { ...item, isFavorite } : item
        ),
      }))

    const wasFavorite = chat.isFavorite

    updateFavorite(!wasFavorite)

    try {
      await chatApi.setFavorite(chatId, !wasFavorite)
    } catch (error) {
      updateFavorite(wasFavorite)
      console.error("Failed to update favorite chat:", error)
    }
  },

  sendMessage: async (chatId, content) => {
    const user = useSessionStore.getState().user

    if (!user)
      return {
        success: false,
        error: "Unauthorized",
      }

    const { chats } = get()
    const chat = chats.find((chat) => chat.id === chatId)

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
      const newMessage = await chatApi.sendMessage(chatId, trimmedContent)

      get().receiveMessage(chatId, newMessage)

      return { success: true, message: newMessage }
    } catch (error) {
      set((state) => ({
        pendingMessages: removeKey(state.pendingMessages, chatId),
      }))

      return {
        success: false,
        error: getErrorMessage(error, "Failed to send message"),
      }
    }
  },

  setDraftMessage: (chatId, content) =>
    set((state) => ({
      draftMessages: content
        ? { ...state.draftMessages, [chatId]: content }
        : removeKey(state.draftMessages, chatId),
    })),

  receiveMessage: (chatId, message) => {
    const userId = useSessionStore.getState().user?.id

    set((state) => {
      const pending = state.pendingMessages[chatId]
      const isOwnPendingConfirmed = pending && message.userId === userId

      const pendingMessages = isOwnPendingConfirmed
        ? removeKey(state.pendingMessages, chatId)
        : state.pendingMessages

      return {
        pendingMessages,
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
      }
    })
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
                lastReadMessageId,
              }
            : chat
        ),
      }))
    } catch (error) {
      console.error("Failed to mark chat as read:", error)
    }
  },
}))
