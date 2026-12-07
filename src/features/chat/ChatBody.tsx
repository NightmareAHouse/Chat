import MessageBubble from "@/features/chat/MessageBubble"
import type { MessageInterface } from "@/types/messages.type"
import { MessageCircle } from "lucide-react"
import { memo, useMemo } from "react"
import { Virtuoso } from "react-virtuoso"
import { StateView } from "@/components/StateView"

type ChatBodyProps = {
  userId: number
  messages: MessageInterface[]
  pendingMessage: MessageInterface | null
}

function ChatBody({ userId, messages, pendingMessage }: ChatBodyProps) {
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
      <Virtuoso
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
              isOwn={message.userId === userId}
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
