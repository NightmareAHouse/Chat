import { useEffect, useMemo } from "react"
import { useChatStore } from "@/store/chat.store"

export function useChats() {
  const chats = useChatStore((state) => state.chats)
  const isLoading = useChatStore((state) => state.isLoading)
  const error = useChatStore((state) => state.error)
  const fetchChats = useChatStore((state) => state.fetchChats)

  const sortedChats = useMemo(
    () =>
      chats.toSorted(
        (a, b) =>
          Date.parse(b.lastMessage?.createdAt ?? b.createdAt) -
          Date.parse(a.lastMessage?.createdAt ?? a.createdAt)
      ),
    [chats]
  )

  useEffect(() => {
    void fetchChats()
  }, [fetchChats])

  return { sortedChats, isLoading, error }
}
