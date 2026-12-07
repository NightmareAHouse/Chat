import { useChatStore } from "@/store/chat.store"
import { useCallback } from "react"

export function useDraftMessage(id?: string) {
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

  return { draftMessage, setDraftMessage }
}
