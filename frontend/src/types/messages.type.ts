export type MessageRole = "user" | "sender"

export interface Message {
  id: number
  chatId: number
  content: string
  role: MessageRole
  createdAt: string
}
