import type { ChatInterface } from "@/types/chat.type"

export const chatApi = {
  async getChats(): Promise<ChatInterface[]> {
    const response = await fetch("/api/chats")

    if (!response.ok) {
      throw new Error("Failed to fetch chats")
    }

    return response.json()
  },
}
