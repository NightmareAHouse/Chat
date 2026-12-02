import { useChatStore } from "@/store/chat.store"

export function useChat(id?: string) {
  return useChatStore((state) => state.chats.find((chat) => chat.id === id))
}
