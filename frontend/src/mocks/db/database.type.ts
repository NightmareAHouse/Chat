import type { UserInterface } from "@/types/user.type"
import type { SessionInterface } from "@/types/session.type"
import type { ChatInterface } from "@/types/chat.type"

export interface MockDatabase {
  users: UserInterface[]
  sessions: SessionInterface[]
  chats: ChatInterface[]
}
