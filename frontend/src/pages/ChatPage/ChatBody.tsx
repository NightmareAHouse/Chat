import MessageBubble from "@/pages/ChatPage/messageBubble.tsx"
import { useParams } from "react-router-dom"
import { useChatStore } from "@/store/chat.store.ts"
import type { Message } from "@/types/messages.type.ts"
import { useEffect, useRef } from "react"
import { Virtuoso } from "react-virtuoso"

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

  console.log(chatData)

  return (
    <Virtuoso
      key={id}
      className="scrollbar-chat min-h-0 flex-1 bg-background"
      data={chatData}
      alignToBottom
      followOutput="auto"
      defaultItemHeight={44}
      increaseViewportBy={{
        top: 1000,
        bottom: 1000,
      }}
      initialTopMostItemIndex={{
        index: Math.max(0, chatData.length - 1),
        align: "end",
      }}
      minOverscanItemCount={50}

      computeItemKey={(_, message) => message.id}
      itemContent={(_, message) => (
        <div className="px-4 py-2">
          <MessageBubble
            text={message.content}
            userMessage={message.role === "user"}
          />
        </div>
      )}
    />
  )
}
