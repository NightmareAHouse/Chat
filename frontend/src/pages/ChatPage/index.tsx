import ChatHeader from "@/pages/ChatPage/ChatHeader.tsx"
import ChatBody from "@/pages/ChatPage/ChatBody.tsx"
import ChatBottom from "@/pages/ChatPage/ChatBottom.tsx"
import { useParams } from "react-router-dom"
import { useChats } from "@/hooks/useChats.ts"

export default function ChatPage() {
  const { id } = useParams()
  const { chats } = useChats()

  if (!chats.length) return null

  return (
    <div className="flex h-full min-h-0 w-full flex-col">
      <ChatHeader title={chats[Number(id)].title} />

      <ChatBody id={id} messages={chats[Number(id)].messages} />

      <ChatBottom />
    </div>
  )
}
