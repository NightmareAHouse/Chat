import { Typography } from "@/components/ui/typography"
import { cn } from "@/lib/utils"
import { NavLink } from "react-router-dom"
import { ChatAvatar } from "@/components/chatAvatar.tsx"
import { useChats } from "@/hooks/useChats.ts"

export default function ChatLists() {
  const { chats } = useChats()

  if (chats.length === 0) return

  return (
    <div className="flex flex-col gap-1">
      {chats.map((chat, i) => (
        <NavLink
          key={i}
          to={`/chat/${i}`}
          className={({ isActive }) =>
            cn(
              "flex items-center justify-between rounded-lg p-3",
              isActive ? "bg-muted" : "hover:bg-muted/40"
            )
          }
        >
          <div className="flex gap-3">
            <ChatAvatar title={chat.title} />

            <div className="flex flex-col">
              <Typography as="h5">{chat.title}</Typography>

              {chat.lastMessage && (
                <Typography as="label" color="muted">
                  {chat.lastMessage.content}
                </Typography>
              )}
            </div>
          </div>
        </NavLink>
      ))}
    </div>
  )
}
