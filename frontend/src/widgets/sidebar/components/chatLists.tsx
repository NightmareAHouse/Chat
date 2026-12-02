import { Avatar, AvatarFallback } from "@/components/ui/avatar.tsx"
import { Typography } from "@/components/ui/typography"
import { cn } from "@/lib/utils"
import { useChatStore } from "@/store/chat.store"
import { NavLink } from "react-router-dom"

export default function ChatLists() {
  const chats = useChatStore((state) => state.chats)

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
            <Avatar className="size-10">
              <AvatarFallback>Ча</AvatarFallback>
            </Avatar>

            <div className="flex flex-col">
              <Typography as="h5">{chat.title}</Typography>

              {chat.lastMessage !== null && (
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
