import { Typography } from "@/components/ui/typography"
import { ArrowLeft } from "lucide-react"
import { NavLink, useParams } from "react-router-dom"
import { useChatStore } from "@/store/chat.store.ts"
import { ChatAvatar } from "@/components/chatAvatar.tsx"

export default function ChatHeader() {
  const { id } = useParams()
  const chatInfo = useChatStore((store) => store.chats[Number(id)])

  return (
    <div className="shrink-0 px-6 py-3 sm:px-4">
      <div className="flex items-center gap-3">
        <NavLink to={`/chat`} className="md:hidden">
          <ArrowLeft />
        </NavLink>

        <ChatAvatar title={chatInfo.title} />

        <div className="flex flex-col">
          <Typography as="h2" size="lg" color="default">
            {chatInfo.title}
          </Typography>

          <Typography as="label" size="sm" color="muted">
            Онлайн
          </Typography>
        </div>
      </div>
    </div>
  )
}
