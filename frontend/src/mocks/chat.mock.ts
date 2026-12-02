import type { ChatInterface } from "@/types/chat.type"
import { mockMessagesByChatId } from "@/mocks/message.mock"

export const mockChats: ChatInterface[] = [
  {
    id: "1",
    title: "AI Assistant",
    isFavorite: true,
  },
  {
    id: "2",
    title: "Technical Support",
    isFavorite: false,
  },
  {
    id: "3",
    title: "Development",
    isFavorite: true,
  },
  {
    id: "4",
    title: "General Chat",
    isFavorite: false,
  },
  {
    id: "5",
    title: "New Chat",
    isFavorite: false,
  },
].map((chat) => {
  const messages = mockMessagesByChatId[chat.id] ?? []
  const lastMessage = messages.at(-1) ?? null
  const createdAt = "2026-12-01T10:00:00Z"

  return {
    ...chat,
    lastMessage,
    createdAt,
    updatedAt: lastMessage?.createdAt ?? createdAt,
  }
})
