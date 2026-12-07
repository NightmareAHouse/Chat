import type { ChatInterface } from "@/types/chat.type"
import type { MessageInterface } from "@/types/messages.type"

export const makeMessage = (
  overrides: Partial<MessageInterface> = {}
): MessageInterface => ({
  id: 1,
  userId: 1,
  content: "Hello",
  createdAt: "2026-12-01T10:00:00.000Z",
  ...overrides,
})

export const makeChat = (
  overrides: Partial<ChatInterface> = {}
): ChatInterface => ({
  id: "chat-1",
  ownerId: 1,
  title: "General",
  isFavorite: false,
  messages: [],
  lastMessage: null,
  lastReadMessageId: 0,
  createdAt: "2026-12-01T10:00:00.000Z",
  updatedAt: "2026-12-01T10:00:00.000Z",
  ...overrides,
})
