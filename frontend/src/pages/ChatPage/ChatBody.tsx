import MessageBubble from "@/pages/ChatPage/messageBubble.tsx"
import type { MessageInterface } from "@/types/messages.type.ts"
import { memo, useEffect, useRef } from "react"
import { Virtuoso } from "react-virtuoso"

type ChatBodyType = {
  id: string | undefined
  messages: MessageInterface[]
}

function ChatBody({ id, messages }: ChatBodyType) {
  const scrollRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!scrollRef.current) return

    scrollRef.current.scrollTop = scrollRef.current.scrollHeight
  }, [id])

  if (messages.length === 0) return

  return (
    <Virtuoso
      key={id}
      className="scrollbar-chat min-h-0 flex-1 bg-background"
      data={messages}
      alignToBottom
      followOutput="auto"
      defaultItemHeight={44}
      increaseViewportBy={{
        top: 1000,
        bottom: 1000,
      }}
      initialTopMostItemIndex={{
        index: Math.max(0, messages.length - 1),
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

export default memo(ChatBody)
