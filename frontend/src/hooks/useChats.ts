import { useEffect } from "react"
import { useChatStore } from "@/store/chat.store"

export function useChats() {
  const chats = useChatStore((state) => state.chats)
  const isLoading = useChatStore((state) => state.isLoading)
  const error = useChatStore((state) => state.error)
  const fetchChats = useChatStore((state) => state.fetchChats)

  useEffect(() => {
    void fetchChats()
  }, [fetchChats])

  return { chats, isLoading, error }
}
