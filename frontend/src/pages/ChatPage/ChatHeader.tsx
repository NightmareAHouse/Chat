import { Typography } from "@/components/ui/typography"
import { ArrowLeft } from "lucide-react"
import { NavLink } from "react-router-dom"
import { ChatAvatar } from "@/components/chatAvatar.tsx"

type ChatHeaderProps = {
  title: string
}

export default function ChatHeader({ title }: ChatHeaderProps) {
  return (
    <div className="shrink-0 px-6 py-3 sm:px-4">
      <div className="flex items-center gap-3">
        <NavLink to={`/chat`} className="md:hidden">
          <ArrowLeft />
        </NavLink>

        <ChatAvatar title={title} />

        <div className="flex flex-col">
          <Typography as="h2" size="lg" color="default">
            {title}
          </Typography>

          <Typography as="label" size="sm" color="muted">
            Онлайн
          </Typography>
        </div>
      </div>
    </div>
  )
}
