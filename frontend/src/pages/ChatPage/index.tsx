import ChatHeader from "@/pages/ChatPage/ChatHeader.tsx"
import ChatBody from "@/pages/ChatPage/ChatBody.tsx"
import ChatFooter from "@/pages/ChatPage/ChatFooter.tsx"
import { useParams } from "react-router-dom"
import { useChat } from "@/hooks/useChat.ts"

export default function ChatPage() {
  const { id } = useParams()
  const {
    chatData,
    pendingMessage,
    isSending,
    sendMessage,
    draftMessage,
    setDraftMessage,
  } = useChat(id)

  if (!chatData) return null

  return (
    <div className="flex h-full min-h-0 w-full flex-col">
      <ChatHeader title={chatData.title} />

      <ChatBody
        id={id}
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
