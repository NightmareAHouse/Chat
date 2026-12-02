import ChatHeader from "@/pages/ChatPage/ChatHeader.tsx"
import ChatBody from "@/pages/ChatPage/ChatBody.tsx"
import ChatBottom from "@/pages/ChatPage/ChatBottom.tsx"
import { useParams } from "react-router-dom"
import { useChat } from "@/hooks/useChat.ts"

export default function ChatPage() {
  const { id } = useParams()
  const chat = useChat(id)

  if (!chat) return null

  return (
    <div className="flex h-full min-h-0 w-full flex-col">
      <ChatHeader title={chat.title} />

      <ChatBody id={id} messages={chat.messages} />

      <ChatBottom />
    </div>
  )
}
