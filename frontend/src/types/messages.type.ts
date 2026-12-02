export type MessageRole = "user" | "sender"

export interface MessageInterface {
  id: number
  content: string
  role: MessageRole
  createdAt: string
}

export type SendMessageResult =
  | { success: true; message: MessageInterface }
  | { success: false; error: string }

export type CreateMessageDto = Pick<MessageInterface, "content">
