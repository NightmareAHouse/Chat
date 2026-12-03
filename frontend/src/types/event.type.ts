import type { MessageInterface } from "@/types/messages.type"

export interface MessageCreatedEvent {
  type: "message.created"
  chatId: string
  message: MessageInterface
}
