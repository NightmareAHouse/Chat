import { useChatStore } from "@/store/chat.store"
import { useCallback } from "react"

export function useChat(id?: string) {
  const chatData = useChatStore((state) =>
    state.chats.find((chat) => chat.id === id)
  )

  const pendingMessage = useChatStore(
    (state) => state.pendingMessages[Number(id)] ?? null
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

  return {
    chatData,
    pendingMessage,
    isSending,
    sendMessage,
    draftMessage,
    setDraftMessage,
  }
}
