import ChatHeader from "@/pages/ChatPage/ChatHeader.tsx"
import ChatBody from "@/pages/ChatPage/ChatBody.tsx"
import ChatBottom from "@/pages/ChatPage/ChatBottom.tsx"

export default function ChatPage() {
  return (
    <div className="flex h-full min-h-0 w-full flex-col">
      <ChatHeader />

      <ChatBody />

      <ChatBottom />
    </div>
  )
}
