export interface MessageInterface {
  id: number
  userId: number
  content: string
  createdAt: string
}

export type SendMessageResult =
  | { success: true; message: MessageInterface }
  | { success: false; error: string }

export type CreateMessageDto = Pick<MessageInterface, "content" | "userId">
