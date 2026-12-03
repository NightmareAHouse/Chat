import { memo } from "react"
import type { ChatInterface } from "@/types/chat.type"
import { NavLink } from "react-router-dom"
import { cn } from "cn"
import { ChatAvatar } from "@/components/chatAvatar"
import { Typography } from "@/components/ui/typography"
import { useSessionStore } from "@/store/session.store.ts"

interface ChatListItemProps {
  chat: ChatInterface
}

function ChatListItem({ chat }: ChatListItemProps) {
  const userId = useSessionStore((state) => state.user?.id)

  const unreadCount = chat.messages.filter(
    (message) =>
      message.id > chat.lastReadMessageId && message.userId !== userId
  ).length

  console.log(unreadCount)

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

      <div className="flex min-w-0 flex-1 flex-col overflow-hidden">
        <div className="flex justify-between">
          <Typography as="h5" className="truncate text-nowrap">
            {chat.title}
          </Typography>

          {unreadCount > 0 && (
            <span className="flex min-w-5 shrink-0 items-center justify-center rounded-full bg-primary px-1.5 py-0.5 text-xs font-medium text-primary-foreground">
              {unreadCount > 99 ? "99+" : unreadCount}
            </span>
          )}
        </div>

        <Typography as="p" color="muted" className="truncate text-nowrap">
          {chat.lastMessage?.content}
        </Typography>
      </div>
    </NavLink>
  )
}

export default memo(ChatListItem)
