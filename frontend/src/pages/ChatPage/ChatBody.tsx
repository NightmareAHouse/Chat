import MessageBubble from "@/pages/ChatPage/messageBubble.tsx"
import { useParams } from "react-router-dom"
import { useChatStore } from "@/store/chat.store.ts"
import type { Message } from "@/types/messages.type.ts"
import { useEffect, useRef } from "react"

const EMPTY_MESSAGES: Message[] = []

export default function ChatBody() {
  const { id } = useParams()
  const scrollRef = useRef<HTMLDivElement>(null)

  const chatData = useChatStore(
    (state) => state.messagesByChatId[id ?? ""] ?? EMPTY_MESSAGES
  )

  useEffect(() => {
    if (!scrollRef.current) return

    scrollRef.current.scrollTop = scrollRef.current.scrollHeight
  }, [id])

  return (
    <div
      ref={scrollRef}
      className="min-h-0 scrollbar-chat flex-1 overflow-y-auto bg-background px-6 py-2"
    >
      <div className="flex min-h-full flex-col justify-end gap-3">
        {chatData.map((data) => (
          <MessageBubble
            text={data.content}
            userMessage={data.role !== "sender"}
          />
        ))}
      </div>
    </div>
  )
}
