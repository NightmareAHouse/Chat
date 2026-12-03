import type { ChatInterface } from "@/types/chat.type"
import { generateMessages } from "./message.mock"

const chatTitlesTemp = ["General", "Development", "Support", "Design", "Random"]

export const generateChats = (userId: number): ChatInterface[] => {
  const randomChatCount = Math.floor(Math.random() * 3) + 2
  const chatTitles = []

  for (let index = 0; index <= randomChatCount; index++) {
    chatTitles.push(
      chatTitlesTemp[Math.floor(Math.random() * chatTitlesTemp.length)]
    )
  }

  return chatTitles.map((title) => {
    const createdAt = new Date().toISOString()

    const messageCount =
      Math.random() < 0.25 ? 0 : Math.floor(Math.random() * 150) + 1

    const messages = generateMessages(messageCount, userId)

    const lastMessage = messages.at(-1) ?? null

    return {
      id: crypto.randomUUID(),
      ownerId: userId,
      title,
      isFavorite: false,
      messages,
      lastMessage,
      lastReadMessageId: lastMessage?.id ?? 0,
      createdAt,
      updatedAt: lastMessage?.createdAt ?? createdAt,
    }
  })
}
