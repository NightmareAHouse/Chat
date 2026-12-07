import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { cn } from "cn"

interface ChatAvatarProps {
  title: string
  className?: string
}

export function ChatAvatar({ title, className }: ChatAvatarProps) {
  return (
    <Avatar className={cn("size-10", className)}>
      <AvatarFallback>
        {title.trim().substring(0, 2).toUpperCase() || "?"}
      </AvatarFallback>
    </Avatar>
  )
}
