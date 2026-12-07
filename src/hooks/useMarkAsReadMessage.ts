import { useChatStore } from "@/store/chat.store"
import { useEffect } from "react"

export function useMarkAsReadMessage(id?: string) {
  const chatData = useChatStore((state) =>
    state.chats.find((chat) => chat.id === id)
  )

  const markAsRead = useChatStore((state) => state.markAsRead)

  const lastMessageId = chatData?.lastMessage?.id

  useEffect(() => {
    if (!id || lastMessageId === undefined) return

    void markAsRead(id)
  }, [id, lastMessageId, markAsRead])
}
