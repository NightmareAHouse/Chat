import MessageBubble from "@/pages/ChatPage/messageBubble.tsx"
import type { MessageInterface } from "@/types/messages.type.ts"
import { memo, useMemo } from "react"
import { Virtuoso } from "react-virtuoso"

type ChatBodyType = {
  id: string | undefined
  messages: MessageInterface[]
  pendingMessage: MessageInterface | null
}

function ChatBody({ id, messages, pendingMessage }: ChatBodyType) {
  const displayMessages = useMemo<MessageInterface[]>(() => {
    if (!pendingMessage) return messages

    return [...messages, pendingMessage]
  }, [messages, pendingMessage])

  if (displayMessages.length === 0) return null

  return (
    <Virtuoso
      key={id}
      className="scrollbar-chat min-h-0 flex-1 bg-background"
      data={displayMessages}
      alignToBottom
      followOutput="auto"
      defaultItemHeight={44}
      increaseViewportBy={{
        top: 1000,
        bottom: 1000,
      }}
      initialTopMostItemIndex={{
        index: Math.max(0, displayMessages.length - 1),
        align: "end",
      }}
      minOverscanItemCount={25}
      computeItemKey={(_, message) => message.id}
      itemContent={(_, message) => (
        <div className="px-4 py-1.5">
          <MessageBubble
            text={message.content}
            userMessage={message.role === "user"}
            createdAt={message.createdAt}
            isPending={message.id === pendingMessage?.id}
          />
        </div>
      )}
    />
  )
}

export default memo(ChatBody)
