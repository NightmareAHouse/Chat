import type { MessageInterface } from "@/types/messages.type"

export interface ChatInterface {
  id: string
  ownerId: number
  title: string
  isFavorite: boolean
  messages: MessageInterface[]
  lastMessage: MessageInterface | null
  lastReadMessageId: number
  createdAt: string
  updatedAt: string
  avatar?: string
}

export type CreateChatDto = Pick<ChatInterface, "title">
