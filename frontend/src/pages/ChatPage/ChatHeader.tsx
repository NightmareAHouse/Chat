import { Avatar, AvatarFallback } from "@/components/ui/avatar.tsx"
import { Typography } from "@/components/ui/typography"
import { ArrowLeft } from "lucide-react"
import { NavLink } from "react-router-dom"

export default function ChatHeader() {
  return (
    <div className="shrink-0 px-6 py-3 sm:px-4">
      <div className="flex items-center gap-3">
        <NavLink to={`/chat`} className="md:hidden">
          <ArrowLeft />
        </NavLink>

        <Avatar className="size-10">
          <AvatarFallback>Б</AvatarFallback>
        </Avatar>

        <div className="flex flex-col">
          <Typography as="h2" size="lg" color="default">
            Бот помощник
          </Typography>

          <Typography as="label" size="sm" color="muted">
            Онлайн
          </Typography>
        </div>
      </div>
    </div>
  )
}
