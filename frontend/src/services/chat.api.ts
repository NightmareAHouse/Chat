import type { ChatInterface } from "@/types/chat.type"
import type { CreateMessageDto, MessageInterface } from "@/types/messages.type"

export const chatApi = {
  async getChats(): Promise<ChatInterface[]> {
    const response = await fetch("/api/chats")

    if (!response.ok) {
      throw new Error("Failed to fetch chats")
    }

    return response.json()
  },

  async sendMessage(
    chatId: string,
    message: CreateMessageDto
  ): Promise<MessageInterface> {
    const response = await fetch(`/api/chats/${chatId}/messages`, {
      method: "POST",
      headers: {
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
}
