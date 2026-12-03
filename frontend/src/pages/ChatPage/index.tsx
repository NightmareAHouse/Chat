import ChatHeader from "@/pages/ChatPage/ChatHeader.tsx"
import ChatBody from "@/pages/ChatPage/ChatBody.tsx"
import ChatFooter from "@/pages/ChatPage/ChatFooter.tsx"
import { Navigate, useParams } from "react-router-dom"
import { useChat } from "@/hooks/useChat.ts"

export default function ChatPage() {
  const { id } = useParams()

  const {
    userId,
    chatData,
    pendingMessage,
    isSending,
    sendMessage,
    draftMessage,
    setDraftMessage,
    updateFavoriteChat,
  } = useChat(id)

  if (userId === undefined) return null

  if (!chatData) return <Navigate to="/" replace />

  return (
    <div className="flex h-full min-h-0 w-full flex-col">
      <ChatHeader
        title={chatData.title}
        chatId={chatData.id}
        isFavoriteChat={chatData.isFavorite}
        updateFavoriteChat={updateFavoriteChat}
      />

      <ChatBody
        id={id}
        userId={userId}
        messages={chatData.messages}
        pendingMessage={pendingMessage}
      />

      <ChatFooter
        key={chatData.id}
        sendMessageHook={sendMessage}
        draftMessage={draftMessage}
        setDraftMessage={setDraftMessage}
        isSending={isSending}
      />
    </div>
  )
}
