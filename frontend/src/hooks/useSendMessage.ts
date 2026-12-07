import { useChatStore } from "@/store/chat.store"
import { useCallback } from "react"

export function useSendMessage(id?: string) {
  const sendMessageAction = useChatStore((state) => state.sendMessage)

  const pendingMessage = useChatStore((state) =>
    id ? (state.pendingMessages[id] ?? null) : null
  )

  const isSending = Boolean(pendingMessage)

  const sendMessage = useCallback(
    async (content: string) => {
      if (!id) return

      return sendMessageAction(id, content)
    },
    [id, sendMessageAction]
  )

  return { pendingMessage, isSending, sendMessage }
}
