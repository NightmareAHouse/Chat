import type { ChatInterface } from "@/types/chat.type"
import type { CreateMessageDto, MessageInterface } from "@/types/messages.type"
import { useSessionStore } from "@/store/session.store"

const getAuthHeaders = () => {
  const token = useSessionStore.getState().token

  if (!token) {
    throw new Error("Unauthorized")
  }

  return {
    Authorization: `Bearer ${token}`,
  }
}

export const chatApi = {
  async getChats(): Promise<ChatInterface[]> {
    const response = await fetch("/api/chats", {
      headers: getAuthHeaders(),
    })

    if (!response.ok) throw new Error("Failed to fetch chats")

    return response.json()
  },

  async createChat(chatName: string): Promise<ChatInterface> {
    const response = await fetch("/api/chats", {
      method: "POST",
      headers: {
        ...getAuthHeaders(),
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ title: chatName }),
    })

    if (!response.ok) throw new Error("Failed to create chat")

    return response.json()
  },

  async makeFavoriteChat(
    chatId: string,
    isFavorite: boolean
  ): Promise<{ isFavorite: boolean }> {
    const response = await fetch(`/api/chats/${chatId}/favorite`, {
      method: "PATCH",
      headers: {
        ...getAuthHeaders(),
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ isFavorite }),
    })

    if (!response.ok) throw new Error("Failed to update favorite chat")

    return response.json()
  },

  async sendMessage(
    chatId: string,
    message: CreateMessageDto
  ): Promise<MessageInterface> {
    const response = await fetch(`/api/chats/${chatId}/messages`, {
      method: "POST",
      headers: {
        ...getAuthHeaders(),
        "Content-Type": "application/json",
      },
      body: JSON.stringify(message),
    })

    if (!response.ok) {
      const data = await response.json().catch(() => null)

      throw new Error(
        data?.message || `Failed to send message (${response.status})`
      )
    }

    return response.json()
  },

  async markAsRead(chatId: string): Promise<{ lastReadMessageId: number }> {
    const response = await fetch(`/api/chats/${chatId}/read`, {
      method: "PATCH",
      headers: getAuthHeaders(),
    })

    if (!response.ok) throw new Error("Failed to mark chat as read")

    return response.json()
  },
}
