import { useChatStore } from "@/store/chat.store"
import { useSessionStore } from "@/store/session.store"
import { useCallback, useEffect } from "react"

export function useChat(id?: string) {
  const userId = useSessionStore((state) => state.user?.id)

  const chatData = useChatStore((state) =>
    state.chats.find((chat) => chat.id === id)
  )

  const makeFavoriteChat = useChatStore((state) => state.makeFavoriteChat)

  const updateFavoriteChat = useCallback(() => {
    if (!id) return

    makeFavoriteChat(id)
  }, [id, makeFavoriteChat])

  const pendingMessage = useChatStore((state) =>
    id ? (state.pendingMessages[id] ?? null) : null
  )

  const isSending = Boolean(pendingMessage)

  const sendMessageAction = useChatStore((state) => state.sendMessage)

  const sendMessage = async (content: string) => {
    if (!id || !content.trim()) return

    return sendMessageAction(id, content.trim())
  }

  const draftMessage = useChatStore((state) =>
    id ? (state.draftMessages[id] ?? "") : ""
  )

  const setDraftMessageAction = useChatStore((state) => state.setDraftMessage)

  const setDraftMessage = useCallback(
    (content: string) => {
      if (!id) return

      setDraftMessageAction(id, content)
    },
    [id, setDraftMessageAction]
  )

  const markAsRead = useChatStore((state) => state.markAsRead)

  const lastMessageId = chatData?.lastMessage?.id

  useEffect(() => {
    if (!id || lastMessageId === undefined) return

    void markAsRead(id)
  }, [id, lastMessageId, markAsRead])

  return {
    userId,
    chatData,
    updateFavoriteChat,
    pendingMessage,
    isSending,
    sendMessage,
    draftMessage,
    setDraftMessage,
  }
}
