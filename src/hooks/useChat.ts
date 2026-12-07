import { useChatStore } from "@/store/chat.store"
import { useSessionStore } from "@/store/session.store"
import { useCallback } from "react"

export function useChat(id?: string) {
  const userId = useSessionStore((state) => state.user?.id)

  const chatData = useChatStore((state) =>
    state.chats.find((chat) => chat.id === id)
  )

  const toggleFavoriteAction = useChatStore((state) => state.toggleFavorite)

  const toggleFavorite = useCallback(() => {
    if (!id) return

    toggleFavoriteAction(id)
  }, [id, toggleFavoriteAction])

  return {
    userId,
    chatData,
    toggleFavorite,
  }
}
