import { getDatabase, saveDatabase } from "@/mocks/db/database.mock"
import { publish } from "@/mocks/services/events.service"
import type { MessageInterface } from "@/types/messages.type"

export const addMessage = (
  chatId: string,
  ownerId: number,
  authorId: number,
  content: string
): MessageInterface | null => {
  const database = getDatabase()

  const chat = database.chats.find(
    (chat) => chat.id === chatId && chat.ownerId === ownerId
  )

  if (!chat) return null

  const message: MessageInterface = {
    id: (chat.lastMessage?.id ?? 0) + 1,
    userId: authorId,
    content,
    createdAt: new Date().toISOString(),
  }

  chat.messages.push(message)
  chat.lastMessage = message
  chat.updatedAt = message.createdAt

  saveDatabase(database)

  publish(ownerId, { type: "message.created", chatId, message })

  return message
}
