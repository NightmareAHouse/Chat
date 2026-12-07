import { useChatStore } from "@/store/chat.store"

export function useChats() {
  const chats = useChatStore((state) => state.chats)

  const sorted = chats.toSorted(
    (a, b) => Date.parse(b.updatedAt) - Date.parse(a.updatedAt)
  )

  const sortedFavoritesChats = sorted.filter((chat) => chat.isFavorite)
  const sortedOthersChats = sorted.filter((chat) => !chat.isFavorite)

  return { sortedFavoritesChats, sortedOthersChats }
}
