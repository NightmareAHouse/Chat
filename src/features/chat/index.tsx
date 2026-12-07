import ChatHeader from "@/features/chat/ChatHeader"
import ChatBody from "@/features/chat/ChatBody"
import ChatFooter from "@/features/chat/ChatFooter"
import { useParams } from "react-router-dom"
import { useChat } from "@/hooks/useChat"
import { useSendMessage } from "@/hooks/useSendMessage"
import { useMarkAsReadMessage } from "@/hooks/useMarkAsReadMessage"
import { StateView } from "@/components/StateView"
import { MessageCircle } from "lucide-react"

export default function ChatPage() {
  const { id } = useParams()

  const { userId, chatData, toggleFavorite } = useChat(id)

  const { pendingMessage, sendMessage, isSending } = useSendMessage(id)

  useMarkAsReadMessage(id)

  if (!userId) return null

  if (!chatData)
    return (
      <div className="h-full min-h-0 w-full content-center">
        <StateView icon={MessageCircle} title="Chat not found" />
      </div>
    )

  return (
    <div className="flex h-full min-h-0 w-full flex-col">
      <ChatHeader
        title={chatData.title}
        chatId={chatData.id}
        isFavorite={chatData.isFavorite}
        onToggleFavorite={toggleFavorite}
      />

      <ChatBody
        key={`body-${chatData.id}`}
        userId={userId}
        messages={chatData.messages}
        pendingMessage={pendingMessage}
      />

      <ChatFooter
        key={`footer-${chatData.id}`}
        chatId={id}
        onSend={sendMessage}
        isSending={isSending}
      />
    </div>
  )
}
