import MessageBubble from "@/pages/ChatPage/messageBubble"
import type { MessageInterface } from "@/types/messages.type"
import { LoaderCircle, MessageCircle } from "lucide-react"
import { memo, useMemo, useState } from "react"
import { Virtuoso } from "react-virtuoso"
import { StateView } from "@/components/stateView"

type ChatBodyType = {
  id: string | undefined
  userId: number
  messages: MessageInterface[]
  pendingMessage: MessageInterface | null
}

function ChatBody({ id, userId, messages, pendingMessage }: ChatBodyType) {
  const [isReady, setIsReady] = useState(false)

  const displayMessages = useMemo<MessageInterface[]>(() => {
    if (!pendingMessage) return messages

    return [...messages, pendingMessage]
  }, [messages, pendingMessage])

  if (!displayMessages.length) {
    return (
      <StateView
        icon={MessageCircle}
        title="No messages yet"
        description="Send your first message."
      />
    )
  }

  return (
    <div className="relative flex min-h-0 flex-1">
      {!isReady && (
        <div role="status" className="absolute inset-0 z-10 flex bg-background">
          <StateView
            icon={LoaderCircle}
            title="Loading messages..."
            iconClassName="animate-spin text-primary"
          />
        </div>
      )}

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
        itemsRendered={(items) => {
          if (items.length) setIsReady(true)
        }}
        itemContent={(_, message) => (
          <div className="px-4 py-1.5">
            <MessageBubble
              text={message.content}
              userMessage={message.userId === userId}
              createdAt={message.createdAt}
              isPending={message.id === pendingMessage?.id}
            />
          </div>
        )}
      />
    </div>
  )
}

export default memo(ChatBody)
