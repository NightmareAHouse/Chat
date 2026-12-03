import { Typography } from "@/components/ui/typography"
import { ArrowLeft, EllipsisVertical, Star } from "lucide-react"
import { NavLink } from "react-router-dom"
import { ChatAvatar } from "@/components/chatAvatar"
import { Input } from "@/components/ui/input"
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover"
import { Checkbox } from "@/components/ui/checkbox.tsx"
import { DEFAULT_BOT_SETTINGS, useBotStore } from "@/store/bot.store.ts"
import { Button } from "@/components/ui/button"
import { cn } from "cn"

type ChatHeaderProps = {
  title: string
  chatId: string
  isFavoriteChat: boolean
  updateFavoriteChat: () => void
}

export default function ChatHeader({
  title,
  chatId,
  isFavoriteChat,
  updateFavoriteChat,
}: ChatHeaderProps) {
  const { autoWrite, interval } = useBotStore(
    (state) => state.settings[chatId] ?? DEFAULT_BOT_SETTINGS
  )

  const setAutoWrite = useBotStore((state) => state.setAutoWrite)
  const setIntervalValue = useBotStore((state) => state.setIntervalValue)

  return (
    <div className="flex w-full min-w-0 shrink-0 items-center justify-between px-6 py-3 sm:px-4">
      <div className="flex items-center gap-3">
        <NavLink to={`/chat`} className="md:hidden">
          <ArrowLeft />
        </NavLink>

        <ChatAvatar title={title} />

        <Typography as="h2" size="lg" color="default">
          {title}
        </Typography>
      </div>

      <div className="flex items-center gap-3">
        <Button
          className="cursor-pointer"
          variant="ghost"
          onClick={updateFavoriteChat}
        >
          <Star className={cn("size-5", isFavoriteChat && "fill-yellow-500")} />
        </Button>

        <Popover>
          <PopoverTrigger>
            <EllipsisVertical className="size-6 cursor-pointer rounded-full hover:bg-muted" />
          </PopoverTrigger>

          <PopoverContent className="w-75" align="end">
            <div className="flex flex-col gap-4">
              <Typography as="h5">Bot settings</Typography>

              <div className="flex items-center gap-2">
                <Checkbox
                  id="auto-write"
                  checked={autoWrite}
                  onCheckedChange={(checked) => setAutoWrite(chatId, checked)}
                />

                <Typography
                  as="label"
                  size="sm"
                  color="muted"
                  htmlFor="auto-write"
                >
                  Enable automatic messages
                </Typography>
              </div>

              <div className="flex items-center justify-between gap-2">
                <Typography
                  as="label"
                  size="sm"
                  color="muted"
                  htmlFor="bot-interval"
                >
                  Message interval
                </Typography>

                <Input
                  id="bot-interval"
                  type="number"
                  min={1}
                  value={interval}
                  disabled={!autoWrite}
                  onChange={(e) => setIntervalValue(chatId, e.target.value)}
                  className="h-8 w-16"
                />

                <Typography as="span" size="sm" color="muted">
                  sec.
                </Typography>
              </div>
            </div>
          </PopoverContent>
        </Popover>
      </div>
    </div>
  )
}
