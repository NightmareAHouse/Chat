import type { ChatInterface } from "@/types/chat.type"
import { generateMessages } from "@/mocks/message.mock"

export const mockChats: ChatInterface[] = [
  {
    id: "1",
    title: "AI Assistant",
    isFavorite: true,
    messages: generateMessages(Math.random() * 150),
  },
  {
    id: "2",
    title: "Technical Support",
    isFavorite: false,
    messages: generateMessages(Math.random() * 150),
  },
  {
    id: "3",
    title: "Development",
    isFavorite: true,
    messages: generateMessages(Math.random() * 150),
  },
  {
    id: "4",
    title: "General Chat",
    isFavorite: false,
    messages: generateMessages(Math.random() * 150),
  },
  {
    id: "5",
    title: "New Chat",
    isFavorite: false,
    messages: [],
  },
].map((chat) => {
  const lastMessage = chat.messages?.at(-1) ?? null
  const createdAt = "2026-12-01T10:00:00Z"

  return {
    ...chat,
    lastMessage,
    createdAt,
    updatedAt: lastMessage?.createdAt ?? createdAt,
  }
})
