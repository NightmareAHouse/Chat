import { memo } from "react"
import type { ChatInterface } from "@/types/chat.type"
import { NavLink } from "react-router-dom"
import { cn } from "cn"
import { ChatAvatar } from "@/components/chatAvatar.tsx"
import { Typography } from "@/components/ui/typography"

interface ChatListItemProps {
  chat: ChatInterface
}

function ChatListItem({ chat }: ChatListItemProps) {
  return (
    <NavLink
      to={`/chat/${chat.id}`}
      className={({ isActive }) =>
        cn(
          "flex items-center gap-3 rounded-lg p-3",
          isActive ? "bg-muted" : "hover:bg-muted/40"
        )
      }
    >
      <ChatAvatar title={chat.title} />

      <div className="flex min-w-0 flex-col">
        <Typography as="h5" className="truncate">
          {chat.title}
        </Typography>

        <Typography as="p" color="muted" className="truncate">
          {chat.lastMessage?.content}
        </Typography>
      </div>
    </NavLink>
  )
}

export default memo(ChatListItem)
