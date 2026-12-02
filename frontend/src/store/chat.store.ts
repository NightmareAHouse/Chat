import { create } from "zustand"
import type { ChatInterface } from "@/types/chat.type"
import type { Message } from "@/types/messages.type"
import { mockChats } from "@/mocks/chat.mock"
import { mockMessagesByChatId } from "@/mocks/message.mock"

interface ChatStore {
  chats: ChatInterface[]
  messagesByChatId: Record<string, Message[]>
}

export const useChatStore = create<ChatStore>()(() => ({
  chats: mockChats,
  messagesByChatId: mockMessagesByChatId,
}))
