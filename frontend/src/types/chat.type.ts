import type { MessageInterface } from "@/types/messages.type"

export interface ChatInterface {
  id: string
  title: string
  isFavorite: boolean
  messages: MessageInterface[]
  lastMessage: MessageInterface | null
  createdAt: string
  updatedAt: string
  avatar?: string
}
