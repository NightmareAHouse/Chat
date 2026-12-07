import { Typography } from "@/components/ui/typography"
import { ArrowLeft, Star } from "lucide-react"
import { Link } from "react-router-dom"
import { ChatAvatar } from "@/components/ChatAvatar"
import { Button } from "@/components/ui/button"
import { cn } from "cn"
import BotSettingsPopover from "@/features/chat/BotSettingsPopover"

type ChatHeaderProps = {
  title: string
  chatId: string
  isFavorite: boolean
  onToggleFavorite: () => void
}

export default function ChatHeader({
  title,
  chatId,
  isFavorite,
  onToggleFavorite,
}: ChatHeaderProps) {
  return (
    <div className="flex w-full min-w-0 shrink-0 items-center justify-between px-6 py-3 sm:px-4">
      <div className="flex items-center gap-3">
        <Link to="/chat" className="md:hidden" aria-label="Back to chat">
          <ArrowLeft />
        </Link>

        <ChatAvatar title={title} />

        <Typography as="h2" size="lg" color="default">
          {title}
        </Typography>
      </div>

      <div className="flex items-center gap-3">
        <Button
          className="cursor-pointer"
          variant="ghost"
          onClick={onToggleFavorite}
          aria-label={isFavorite ? "Remove from favorite" : "Add to favorite"}
          aria-pressed={isFavorite}
        >
          <Star className={cn("size-5", isFavorite && "fill-yellow-500")} />
        </Button>

        <BotSettingsPopover chatId={chatId} />
      </div>
    </div>
  )
}
