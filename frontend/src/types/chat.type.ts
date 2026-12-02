import type { Message } from "@/types/messages.type"

export interface ChatInterface {
  id: string
  title: string
  isFavorite: boolean
  lastMessage: Message | null
  createdAt: string
  updatedAt: string
  avatar?: string
}
