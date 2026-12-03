import { useMemo } from "react"
import { useChatStore } from "@/store/chat.store"

export function useChats() {
  const chats = useChatStore((state) => state.chats)
  const isLoading = useChatStore((state) => state.isLoading)
  const error = useChatStore((state) => state.error)

  const sortedChats = useMemo(() => {
    const sorted = chats.toSorted(
      (a, b) => Date.parse(b.updatedAt) - Date.parse(a.updatedAt)
    )

    return {
      favoriteChat: sorted.filter((chat) => chat.isFavorite),
      notFavoriteChat: sorted.filter((chat) => !chat.isFavorite),
    }
  }, [chats])

  return { sortedChats, isLoading, error }
}
