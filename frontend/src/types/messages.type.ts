export type MessageRole = "user" | "sender"

export interface MessageInterface {
  id: number
  content: string
  role: MessageRole
  createdAt: string
}
